<div align="center">

![gfg Typeface logo](public/icon/128.png)

# gfg Typeface

**Free, open-source fonts and text size control for every site - per-site fonts, relative text size, language fonts, line spacing and weight for Chromium browsers.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-Chromium%20133%2B-4285F4.svg?logo=googlechrome&logoColor=white)](#download--install)
[![Latest Release](https://img.shields.io/github/v/release/ShahFaisalGfG/gfgTypeface?color=brightgreen&label=Latest%20Release)](https://github.com/ShahFaisalGfG/gfgTypeface/releases/latest)

</div>

---

gfg Typeface changes how text looks on the web: pick a font, a text size, line spacing and weight for each site or for all sites, and give languages such as Urdu, Arabic, Hindi or Chinese their own font. Text sizes stay relative to each site's own sizes, so page layouts keep working. No account, no servers, no tracking.

> *Your fonts. Every site. Layouts intact.*

![gfg Typeface popup](store/assets/screenshot-1-popup.png)

---

## Table of Contents

- [gfg Typeface](#gfg-typeface)
  - [Table of Contents](#table-of-contents)
  - [Who Is This For?](#who-is-this-for)
  - [Why gfg Typeface?](#why-gfg-typeface)
  - [Features](#features)
  - [Screenshots](#screenshots)
  - [Download \& Install](#download--install)
    - [Updating](#updating)
    - [Upgrading from gfg Font Changer 3.x](#upgrading-from-gfg-font-changer-3x)
  - [How to Use](#how-to-use)
    - [This site and all sites](#this-site-and-all-sites)
    - [The settings page](#the-settings-page)
    - [Keyboard shortcuts](#keyboard-shortcuts)
  - [Settings in Brief](#settings-in-brief)
  - [Troubleshooting](#troubleshooting)
  - [Limitations](#limitations)
  - [Permissions](#permissions)
  - [Privacy](#privacy)
  - [Roadmap](#roadmap)
  - [For Developers](#for-developers)
  - [License \& Credits](#license--credits)
  - [Support the Project](#support-the-project)

---

## Who Is This For?

- **Readers** who want comfortable text everywhere without zooming whole pages
- **People with low vision or dyslexia** who read better in a particular font, size or spacing
- **Multilingual readers** who want Urdu, Arabic, Persian, Hindi, Chinese and other scripts in a font made for them, even inside English pages
- **Developers and writers** who want one code font across documentation sites
- **Anyone** tired of tiny, thin or cramped text on the sites they visit every day

---

## Why gfg Typeface?

Browser zoom makes everything bigger, including the layout. Font extensions usually set one fixed size, which flattens headings into body text and breaks menus and grids. gfg Typeface changes text the way the site's designer would have, relative to the sizes the site already uses.

- 🔤 **Relative text size** - 120% makes every piece of text 20% larger than the site made it, from headings to footnotes
- 🧱 **Layouts stay intact** - computed sizes and layout boxes don't change, so menus, grids and fixed headers keep their shape
- 🌐 **Language fonts per glyph** - an Urdu word inside an English sentence gets your Urdu font, the way phones mix scripts
- 🔒 **Private** - settings stay in your browser's sync storage; the only request is an anonymous daily update check to GitHub, which you can turn off
- ⚡ **No flash, no lag** - work runs before the browser paints, and large pages are processed in slices

[How gfg Typeface Works](docs/how-it-works.md) explains what happens inside a page.

---

## Features

- **Fonts per site or for all sites.** Choose from the fonts installed on your computer. Sites without their own settings use your all-sites defaults; each site can override any setting or be switched off.
- **Text size relative to the site.** 120% makes every piece of text 20% larger than the site made it, from headings to footnotes. Computed sizes and layout boxes stay untouched, so menus, grids and fixed headers keep their shape.
- **Matched replacement fonts.** With "Match the original text size" on, a replacement font is sized so its lowercase letters are as tall as the font it replaces. Text keeps its visual size when you swap fonts.
- **Language fonts.** Set a font and a size per language, and under **Advanced** its own line spacing and weight (for example taller lines for Nastaliq). The font applies to every letter of that language, even inside English sentences; size, line spacing and weight apply to paragraphs written in that language. Urdu, Arabic and Persian share a script, so the extension tells them apart by the page's `lang` attributes and by letters only one of them uses.
- **Line spacing and weight.** Scale line spacing from 80% to 200% and make text lighter or bolder. Weight changes depend on the weights a font provides.
- **Code font.** Replace monospace fonts in code blocks, or keep the site's own.
- **Icons stay intact.** Icon fonts (Font Awesome, Material Symbols and others), emoji and private-use glyphs keep their fonts.
- **Page zoom.** The popup controls the browser's own per-site zoom, the same zoom as Ctrl + and Ctrl -.
- **Live preview.** Changes show on the page while you drag a slider.
- **Everywhere on the page.** Works in iframes, open and closed shadow DOM (web components such as Reddit's), pages that load content as you scroll, and pages with strict Content Security Policies.
- **Settings page.** Every site with its own settings in one list, plus import, export and reset.
- **Update notice.** Once a day the extension asks GitHub for the latest release, and when it is newer, the popup and the settings page say so with a download link. Nothing is downloaded or installed on its own. See [Updating](#updating).

---

## Screenshots

| Before and after | Settings page |
| --- | --- |
| ![The same page before and after gfg Typeface](store/assets/screenshot-2-before-after.png) | ![The settings page with its site list](store/assets/screenshot-3-options.png) |

![More options in the popup: line spacing, weight, code font and language fonts](store/assets/screenshot-4-more-options.png)

---

## Download & Install

gfg Typeface is distributed on [GitHub Releases](https://github.com/ShahFaisalGfG/gfgTypeface/releases). It is not listed in an extension store yet; Chrome Web Store and Microsoft Edge Add-ons listings are planned (see [Roadmap](#roadmap)).

| Package | Browsers |
| --- | --- |
| [`gfgTypeface_4.0.1_chrome.zip`](https://github.com/ShahFaisalGfG/gfgTypeface/releases/latest) | Chrome, Edge, Brave, Opera, Vivaldi and other Chromium browsers based on Chromium 133 or newer |

1. Download `gfgTypeface_<version>_chrome.zip` from the [latest release](https://github.com/ShahFaisalGfG/gfgTypeface/releases/latest) and unzip it into a folder you will keep, for example `Documents\Extensions\gfgTypeface`.
2. Open the extensions page (`chrome://extensions`, `edge://extensions` or `opera://extensions`) and turn on **Developer mode**.
3. Click **Load unpacked** and select the unzipped folder, the one that contains `manifest.json`.

To build the extension yourself instead, see [Building from Source](docs/development.md#building-from-source) and load `.output/chrome-mv3`. The repository folder itself has no `manifest.json` and can't be loaded.

Firefox is not supported: it has no API for listing installed fonts.

### Updating

Extensions loaded unpacked don't update on their own, so gfg Typeface tells you when a new version is out. Once a day it asks GitHub for the latest release, and when that release is newer than yours, the popup and the settings page show **gfg Typeface X.Y.Z is available** with links to download the zip, read what's new and follow these steps. **Dismiss** hides the notice until the next version. Nothing is downloaded or installed on its own.

The check is one anonymous request to `api.github.com` a day. To turn it off, switch off **Check for updates once a day** on the settings page. The settings page also shows the installed version next to a **Check for updates** link to the latest release.

To update:

1. Download the new zip and unzip it over the folder you loaded, replacing its files.
2. On the extensions page, press **Reload** on gfg Typeface.

Keep the same folder. The browser gives an unpacked extension an ID based on its folder's path, and your settings belong to that ID: an extension loaded from another folder starts with empty settings. For the same reason, settings sync between your devices only when the extension is loaded from the same folder path on each. To move to another folder, use **Export** on the settings page first and **Import** afterwards.

What changed in each version is in the [Changelog](docs/changelog.md).

### Upgrading from gfg Font Changer 3.x

Unzip 4.0 over the folder you loaded 3.x from (replacing its files, including the old `manifest.json`), then press **Reload**. Settings from 3.x move over on the first start: each site's font is kept, and the pixel size change becomes a percentage of a 16 px base (+2 px becomes 115%). The old page scaling setting is not carried over; page zoom now uses the browser's own per-site zoom, which keeps its own settings.

---

## How to Use

Click the toolbar button to open the popup.

- **This site / All sites** chooses what you edit. See [This site and all sites](#this-site-and-all-sites).
- The switch in the header turns changes on or off for the site, or pauses the all-sites defaults.
- Pick a font and drag **Text size**. The page changes while you drag.
- **More options** holds line spacing, weight, the code font and language fonts.
- **All settings** opens the settings page with every site that has its own settings, plus import, export and reset.

The toolbar badge shows **ON** in blue when the site has its own settings and in gray when the all-sites defaults apply.

### This site and all sites

**All sites** edits the defaults that every site without its own settings uses. **This site** edits the current site only. In "This site", each setting shows **This site** when the site overrides it or **Default** when it comes from the all-sites defaults; the reset button next to an override returns it to the default.

Site settings belong to the site's host name, with a leading `www.` ignored, so `www.example.com` and `example.com` share them.

### The settings page

**All settings** in the popup or the right-click menu opens the settings page. It lists every site that has its own settings, where you can find a site, change its settings, switch it off or remove it. It also has:

- **Export** and **Import** for all your settings as a file. An import replaces all current settings.
- **Reset defaults** for the all-sites defaults, and **Reset all** to delete every setting.
- **Check for updates once a day**.
- **About**: the installed version, the keyboard shortcuts, and links to the latest release, the source code, the privacy policy, the licences and reporting a problem.

### Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Alt+Shift+F | Turn changes on or off for the current site |
| Alt+Shift+Up | Text 10% larger on the current site |
| Alt+Shift+Down | Text 10% smaller on the current site |
| Alt+Shift+0 | Reset text size on the current site |

Change them at `chrome://extensions/shortcuts`. Right-clicking a page or the toolbar button also offers **Change fonts on this site** and **All settings**.

---

## Settings in Brief

Every setting can be set for all sites and overridden for one site.

| Setting | What it does | Range |
| --- | --- | --- |
| Font | Replaces the site's text font with one installed on your computer | Any installed font, or the site's own |
| Match the original text size | Sizes a replacement font so its lowercase letters are as tall as the font it replaces | On by default |
| Text size | Scales every piece of text relative to the size the site gave it | 50% to 200% |
| Line spacing | Scales the site's own line spacing | 80% to 200% |
| Weight | Makes text lighter or bolder, within the weights the font provides | -300 to +300 |
| Code font | Replaces monospace fonts in code blocks | Any installed font, or the site's own |
| Language fonts | A font and a size per language, with line spacing and weight under **Advanced** | Size 50% to 200% |

Page zoom in the popup is the browser's own per-site zoom, and **Check for updates once a day** on the settings page is on by default.

---

## Troubleshooting

- **The popup says it can't change this page.** Browsers don't let extensions change their own pages, such as `chrome://` pages and the Chrome Web Store.
- **Load unpacked says the manifest is missing.** Select the unzipped folder that contains `manifest.json`. The repository folder has none; build it and load `.output/chrome-mv3`.
- **My settings are empty after an update or on another computer.** Settings belong to the folder the extension was loaded from. Load it from the same folder, and from the same folder path on each device for sync, or move settings with **Export** and **Import**. See [Updating](#updating).
- **A setting has no effect on a site.** Check the [Limitations](#limitations): canvas apps, `!important` font rules and hover-only styles are out of reach, and weight depends on the weights a font provides.
- **A site still looks wrong.** [Open an issue](https://github.com/ShahFaisalGfG/gfgTypeface/issues) with the site's address.

---

## Limitations

- Browsers don't let extensions change their own pages (`chrome://`, the Chrome Web Store).
- Apps that draw text on a canvas, such as Google Docs and Google Sheets, are not affected.
- Boxes sized in `em` or `ch` keep their size while the text inside grows.
- Per-language text size, line spacing and weight apply to whole paragraphs in that language. An Urdu word inside an English paragraph gets the Urdu font at the paragraph's size and spacing.
- Fonts and line heights that a site changes only on hover keep their resting values.
- A site's inline `!important` font rules, and `!important` rules in cascade layers that the site declares before the extension's own, win over your settings.
- Browser sync storage holds settings for about 500 sites.

---

## Permissions

| Permission | Why |
| --- | --- |
| Access to all sites | Apply your fonts on the sites you visit. |
| `storage` | Save your settings in your browser's sync storage, which your browser syncs between your devices when sync is on. |
| `fontSettings` | List the fonts installed on your computer. |
| `scripting` | Apply settings to tabs that were already open when the extension was installed or updated. |
| `contextMenus` | The right-click menu entries. |
| `alarms` | Check for a new release once a day. The browser shows no warning for it. |

---

## Privacy

Settings, including the host names of sites you configure, are stored in your browser's sync storage. The only request the extension sends is the daily update check: one anonymous request to `api.github.com` that carries none of your settings or sites. Turn it off with **Check for updates once a day** on the settings page. See [PRIVACY.md](PRIVACY.md).

---

## Roadmap

| Target | Plan |
| --- | --- |
| **v4.0.0** | First GitHub release of the rewrite, as a zip to load unpacked |
| **Later** | Chrome Web Store and Microsoft Edge Add-ons listings (the listing text and images are ready in `store/`) |

Have a feature idea or a site that doesn't look right? [Open an issue](https://github.com/ShahFaisalGfG/gfgTypeface/issues).

---

## For Developers

gfg Typeface is written in TypeScript with WXT and needs Node.js 22 or newer to build. These pages cover the code:

- [Development](docs/development.md): building from source, scripts, tests, project layout, code rules, releases and contributing
- [How gfg Typeface Works](docs/how-it-works.md): the content engine, boundary detection, text size, language fonts, architecture and the settings model
- [Changelog](docs/changelog.md): every version, with the full notes in [release_notes/](release_notes/)

---

## License & Credits

gfg Typeface is free and open-source software, released under the [MIT License](LICENSE) - free to use, modify, and distribute. Third-party code bundled in the extension is listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Built with [WXT](https://wxt.dev/), TypeScript, Vitest and Playwright.

Built with ❤️ by **Shah Faisal** · [Portfolio](https://shahfaisalgfg.github.io/) · [shahfaisalgfg@gmail.com](mailto:shahfaisalgfg@gmail.com)

---

## Support the Project

gfg Typeface is free and will always stay free. If it made the web easier to read for you, here are a few ways to give back:

- ⭐ **Star the repo** - it takes two seconds and helps others find the project
- 🐛 **Report a bug** - a site that looks wrong is worth an issue
- 💡 **Suggest a feature** - if you need it, chances are someone else does too
- 🔁 **Share it** - tell a friend, post it in a forum, or mention it in a blog post
- 🛠️ **Contribute code** - PRs are always welcome; see [Contributing](docs/development.md#contributing)

**[★ Star gfg Typeface on GitHub](https://github.com/ShahFaisalGfG/gfgTypeface)**

---

*Read the web your way.* 🔤
