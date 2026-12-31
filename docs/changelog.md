# Changelog

Every gfg Typeface version, newest first. The full release notes for each version are in [release_notes/](../release_notes/).

[Back to the README](../README.md)

## Next version
- ℹ️ **About card** on the settings page, with the version, the keyboard shortcuts and the project's links, and a note that says when a change is saved.
- 🛠️ **A failed import keeps your settings.** A file with more sites than the browser's sync storage takes used to delete everything first.
- 🛠️ **Chinese and Japanese together:** with a font for each, text without a language mark gets the right one, also a Japanese headline that is nearly all Chinese characters.
- 🛠️ **A change that couldn't be saved** is tried again with the next one, and too many changes in a minute are no longer reported as full storage.
- 🛠️ A click on the open font list closes it, quick presses of the size shortcuts each count, and the right-click menu shows the state of the site in front when several windows are open.
- 🛠️ Pages in strict XHTML keep their scripts and head untouched.

## v4.0.1 - November 2026
- 🔔 **Update notice:** once a day the extension asks GitHub for the latest release; when it is newer, the popup and the settings page show a notice with links to the zip, the release notes and the update steps. Nothing is downloaded or installed on its own.
- ⚙️ **Updates switch:** **Check for updates once a day** on the settings page, on by default.
- 🔒 **New permission:** `alarms`, which schedules the daily check and shows no install warning.

## v4.0.0 - October 2026
- ✨ **Renamed and rewritten:** gfg Font Changer is now gfg Typeface, rewritten from scratch in TypeScript with WXT.
- 🔤 **Relative text size:** a percentage of each site's own sizes, without layout breakage, and replacement fonts matched to the x-height of the fonts they replace.
- 🌐 **Language fonts:** per-language fonts and sizes, applied per glyph inside mixed-language text, with optional per-language line spacing and weight.
- 🎛️ **More settings:** all-sites defaults with per-site overrides and a per-site off switch; line spacing, weight and a code font; live preview in the popup.
- 🗂️ **Settings page:** site list, import, export and reset, with the installed version and a link to the latest release.
- ⌨️ Toolbar badge, keyboard shortcuts and right-click menu.
- 🧩 Works in iframes, shadow DOM, pages that load content dynamically and pages with strict Content Security Policies; icon fonts, emoji and code keep their fonts.
- 🔧 **Changed:** page scaling uses the browser's own per-site zoom instead of a CSS transform; settings are stored per site, and 3.x fonts and font size changes are migrated; requires Chromium 133 or newer.
- 🔒 **Fewer permissions:** the `downloads`, `webNavigation`, `tabs` and `activeTab` permissions are gone.

## v3.0 - December 2024 (gfg Font Changer)
- Per-site font, font size change (-5 to +5 px) and page scaling, with reset buttons. Fixes to font size and the reset buttons followed in October 2025.

[Full release notes →](../release_notes/)
