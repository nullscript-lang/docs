---
description: "Fix or add a page in the NullScript documentation, from setup to pull request."
---

# Contributing

This page is about the documentation. To work on the compiler, read the [compiler guide](https://github.com/nullscript-lang/nullscript/blob/main/CONTRIBUTING.md).

## Set up

1. Fork the [docs repository](https://github.com/nullscript-lang/docs)
2. Clone your fork and start the site:

```bash
git clone https://github.com/YOUR_USERNAME/docs.git
cd docs
npm install
npm run dev
```

The site opens at `http://localhost:5173`.

## Make a change

Pages are Markdown files in `src/`:

| Folder | Contents |
| --- | --- |
| `guide/` | Explanations and tutorials |
| `language/` | One page for each part of the language |
| `examples/` | Complete programs |
| `reference/` | Keywords, syntax, and error messages |
| `cli/` | The `nsc` command |
| `community/` | Questions and this page |

Start each page with a one-sentence `description`. Search engines and shared links show it. If you add a page, link it in `.vitepress/config.ts`.

### Code samples

Mark NullScript samples with `nullscript` and plain JavaScript with `javascript`. Every `nullscript` sample must compile:

```bash
npm test
```

Add `runnable: true` to the top of a page to give every sample a **Try it** button that opens the playground.

### Writing

- Say what something does before you explain how
- Use the word a beginner would use
- Show one short example for each idea
- Leave out exclamation marks, emoji, and claims you cannot check

## Send it

1. Run `npm test` and `npm run build`. The build fails on broken links.
2. Commit with a short message, such as `docs: explain contextual keywords`
3. Open a pull request that says what was wrong or missing

Not sure whether a change is wanted? [Open an issue](https://github.com/nullscript-lang/docs/issues) first.
