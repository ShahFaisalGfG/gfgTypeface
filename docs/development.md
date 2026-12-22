# Development

This page covers building gfg Typeface from source, the npm scripts, tests, the project layout, code rules, releases and contributing.

[Back to the README](../README.md)

## Contents

- [Building from Source](#building-from-source)
- [Scripts](#scripts)
- [Tests](#tests)
- [Project layout](#project-layout)
- [Code rules](#code-rules)
- [Versioning \& Releases](#versioning--releases)
- [Contributing](#contributing)

## Building from Source

Requirements: Node.js 22 or newer and npm.

```bash
git clone https://github.com/ShahFaisalGfG/gfgTypeface.git
cd gfgTypeface
npm install
npm run dev
```

`npm run dev` opens a browser with the extension loaded and reloads it on changes. `npm run build` writes the production build to `.output/chrome-mv3`, the folder to load unpacked. The repository folder itself has no `manifest.json` and can't be loaded.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run build` | Production build in `.output/chrome-mv3` |
| `npm run zip` | Release zip `.output/gfgTypeface_<version>_chrome.zip` |
| `npm run typecheck` | TypeScript checks |
| `npm run lint` | ESLint |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | Builds, then runs end-to-end tests in Playwright's Chromium with the extension loaded |
| `npm run icons` | Renders `assets/icon.svg` to `public/icon/*.png` |
| `npm run store-assets` | Renders the screenshots and the promo tile to `store/assets/` |

The store listing text and the list of store images are in [store/listing.md](../store/listing.md).

## Tests

Unit tests in `tests/unit/` cover pure logic with Vitest. End-to-end tests in `tests/e2e/` cover page behavior with Playwright and the built extension.

End-to-end tests use local fixture pages served by `tests/e2e/server.mjs` and never contact live sites; the browser they launch can't resolve `api.github.com`, so the update check stays offline. They need Playwright's Chromium (`npx playwright install chromium`); branded Chrome ignores unpacked extensions loaded from the command line. Some tests measure text in fonts that ship with Windows (Georgia, Verdana, Courier New), so CI runs them on Windows.

## Project layout

```
src/
  entrypoints/   background service worker, content scripts, popup and settings page
  engine/        the content-side engine: boundary detection, CSS builder, traversal, font metrics
  lib/           settings model, storage, languages, fonts, site keys, commands, update check
  ui/            shared design tokens and components used by the popup and settings page
tests/unit/      Vitest unit tests
tests/e2e/       Playwright tests and fixture pages
release_notes/   release notes for every version, used as the GitHub release text
store/           listing text and images prepared for a future extension store listing
.github/         CI: tests on every push, build and release on every version tag
```

[How gfg Typeface Works](how-it-works.md#architecture) describes each engine module.

## Code rules

- The popup and the settings page are vanilla TypeScript built from the shared components and tokens in `src/ui/`. Extend those before adding page-specific controls.
- Keep page-facing work in the content engine fast: no style reads in per-node hot paths beyond what boundary detection needs, reads batched before writes, and nothing that runs on every scroll.
- Never write attributes inside editable content.
- Check the popup and the settings page in light and dark themes and with the keyboard.

## Versioning & Releases

gfg Typeface follows [Semantic Versioning](https://semver.org/): `MAJOR.MINOR.PATCH`. The version lives in one place, `package.json`, and the build writes it into the extension's manifest. Releases are tagged `v<version>` and published as **gfg Typeface v\<version\>** with one asset, `gfgTypeface_<version>_chrome.zip`.

To release a version:

1. Set `version` in `package.json` and write `release_notes/release_notes_v<version>.md`.
2. Add the version to the [Changelog](changelog.md).
3. Merge `dev` into `main`, then tag `main` and push the tag:

   ```bash
   git tag v4.0.0
   git push origin v4.0.0
   ```

The [Build and Release](../.github/workflows/build-release.yml) workflow checks that the tag matches `package.json` and that the release notes exist, runs the full test suite, builds the zip, and publishes the GitHub release with the release notes as its text. Re-running it, or pushing the tag again, replaces the zip of the existing release.

## Contributing

Contributions are welcome - bug reports, fixes, new language fonts, or a clearer sentence in the docs.

1. **Fork** the repository and clone your fork
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes and make sure `npm run typecheck`, `npm run lint`, `npm test` and `npm run test:e2e` pass
4. Commit with a clear message and open a **Pull Request** targeting the `dev` branch

For significant changes, please [open an issue](https://github.com/ShahFaisalGfG/gfgTypeface/issues) first to discuss the approach.
