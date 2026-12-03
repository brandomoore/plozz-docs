# Plozz Docs

[Read the guides at docs.plozz.app](https://docs.plozz.app/) for help setting up Plozz on Apple TV, iPhone, or iPad, connecting a media source, and troubleshooting playback.

## How it works

The guides are [Markdown files](content/) published as a static site on GitHub Pages. Pagefind indexes individual sections so a search can take you straight to an answer.

A [daily workflow](https://github.com/brandomoore/plozz-docs/actions/workflows/update-docs.yml) checks the source of the [Plozz app](https://github.com/brandomoore/Plozz). When guides need updating, a writer and a separate reviewer work from the same app revision. Changes go live only after the checks pass. The guides track app `main`, which can be ahead of an installed release.

## Contribute

[Report a docs issue](https://github.com/brandomoore/plozz-docs/issues) with the guide link, your device, and what you saw instead. To suggest an edit, open a pull request. Write for the person using the app; the [editorial guide](EDITORIAL.md) explains how to check instructions against the source.

For guide edits, use Node.js 22+ and the GitHub CLI with read access to the app repository:

```sh
npm ci
npm run source:plan    # Freeze the app revision before editing
npm run check:content  # Check your draft
```

Keep source citations in [pages.json](content/pages.json) and affected tasks and screens in [coverage.json](content/coverage.json). For an already reviewed checkout, `npm run build` generates the site in `dist/`.

### Guide components

Use numbered lists for steps, **bold** for controls, and `>` between selectable items in a settings path. Put `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, or `[!WARNING]` on the first line of a blockquote for a callout. Set `platforms` in `pages.json` when a guide is platform-specific. A `plozz-diagram` fence takes one [approved diagram ID](tools/diagrams.mjs); include its source citations.

The site bundles [Manrope](public/font-license.txt), [Phosphor icons](https://phosphoricons.com/), and [Simple Icons](https://github.com/simple-icons/simple-icons/tree/13.21.0) ([CC0](https://github.com/simple-icons/simple-icons/blob/13.21.0/LICENSE.md)). Discord and GitHub marks identify their respective services.
