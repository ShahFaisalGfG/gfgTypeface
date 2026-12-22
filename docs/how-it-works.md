# How gfg Typeface Works

This page explains what the extension does inside a page: how it finds the elements to change, how text size, language fonts and timing work, how the code is organized, and how settings are stored.

[Back to the README](../README.md)

## Contents

- [Boundary detection](#boundary-detection)
- [Text size](#text-size)
- [Language fonts](#language-fonts)
- [Timing and large pages](#timing-and-large-pages)
- [Icons, emoji and code](#icons-emoji-and-code)
- [Architecture](#architecture)
- [Settings model](#settings-model)

## Boundary detection

The content script tags only the elements where a site's own typography changes (a heading that sets its own font, a code block, an input) and leaves everything else to CSS inheritance. All settings become CSS custom properties in one constructed stylesheet that is adopted into the page and every shadow root, so pages with strict Content Security Policies work the same.

Each element is compared with its flat-tree parent's current values. When a parent gets tagged, children that looked inherited are read again: a child that repeats its parent's original value (`p { font-family: X }` inside an `X` div) now differs from the overridden parent and gets its own tag. Rounds repeat until nothing changes, and each round batches all reads before all writes, so a round costs one style recalculation.

The flat tree covers the light DOM, open and closed shadow roots, and slots. Frames run their own copy of the engine.

## Text size

Text size uses `font-size-adjust: ic-width`, which scales the glyphs of every font in a run by the same factor without changing the computed `font-size`. Nested `em` sizes don't compound, sizes set with `clamp()` or viewport units keep responding to the window, and pages that change sizes later stay correct. Line heights are scaled alongside so lines never overlap.

With "Match the original text size" on, a replacement font is sized to the x-height of the font it replaces. Font metrics come from the browser's own engine: a hidden element with a closed shadow root is created, measured and removed in one task, so the page never renders or keeps it.

The engine relies on `font-size-adjust: ic-width` and typed `attr()`, which is why gfg Typeface requires Chromium 133 or newer.

## Language fonts

Language fonts are `@font-face` rules limited by `unicode-range` to the language's script, placed before your main font. That gives every glyph of that script the language font, the way iPhones mix Urdu and English.

`@font-face` needs `local()` face names, and Chrome matches `local()` against face names, not family names. The settings page lists every installed face of a family through the Local Font Access API when you allow it, and tries common full-name and PostScript-name patterns otherwise.

Languages that share a script (Urdu, Arabic, Persian) share Unicode ranges, so the engine tells them apart by `lang` attributes or by letters unique to each language. A language's own size, line spacing and weight apply to paragraphs where that language dominates the text.

## Timing and large pages

Work runs before the browser paints, so changed pages appear without a flash of the original fonts. Large pages are processed in slices so scrolling stays smooth. The engine watches the DOM and the page's stylesheets and checks again only what changed.

Content scripts can't observe `attachShadow` calls, and looking up closed shadow roots on every element would be too slow. A small script that runs in the page's own world reports shadow roots attached to hosts that are already in the document.

## Icons, emoji and code

The engine classifies each font family a page uses. Icon fonts (Font Awesome, Material Symbols and others), emoji fonts and private-use glyphs keep their fonts. Monospace families count as code: they get the code font, or keep the site's font when no code font is set.

## Architecture

| Path | Role |
| --- | --- |
| `src/entrypoints/background.ts` | Service worker: toolbar badge, keyboard shortcuts, right-click menu, moving settings over from 3.x, applying settings to tabs that were open at install, and the daily update alarm |
| `src/entrypoints/content.ts` | Content script that runs the engine in every page and frame; frames follow the settings of the tab's top-level site |
| `src/entrypoints/shadow-hook.content.ts` | Page-world script that reports shadow roots to the content script |
| `src/entrypoints/popup/`, `src/entrypoints/options/` | The popup and the settings page |
| `src/engine/boundary.ts` | Boundary detection |
| `src/engine/classify.ts` | Classifies font families as text, icon, emoji or code |
| `src/engine/css.ts` | Pure CSS builder: settings become custom properties on tagged elements |
| `src/engine/engine.ts` | Engine lifecycle: the constructed stylesheet, adopting it into every shadow root, watching the DOM and scheduling work before paint |
| `src/engine/plan.ts` | Derives what the engine must track and apply from the settings in effect |
| `src/engine/probe.ts` | Font metrics measured in the browser's own engine |
| `src/engine/tree.ts` | Flat-tree traversal through shadow roots and slots |
| `src/lib/` | Settings model, storage, languages, fonts, site keys, commands, messages and the update check |
| `src/ui/` | Shared design tokens and components used by the popup and the settings page |

## Settings model

Settings live in the browser's `storage.sync` area, one item for the all-sites defaults and one item per site, so each stays far below the 8 KB item quota and settings follow you across devices. Browser sync storage holds settings for about 500 sites.

- The all-sites defaults hold a font, "Match the original text size", text size, line spacing, weight, a code font and language fonts, plus a switch that pauses them.
- A site's settings override any of those and can switch the site off. A site can also remove an all-sites language font for itself.
- Sites are keyed by host name, with a leading `www.` ignored.
- Everything read from storage or imported from a file is checked and clamped to the allowed ranges before use.

The update check keeps its state on the device in `storage.local`, one key per field: whether the check is on, the latest release found, when it last checked and the dismissed version. Only copies loaded unpacked run the check. **Reset all** and **Import** clear only sync storage, so the update check's state stays.
