<div align="center">

<img src="src/public/logo.svg" alt="" width="96" height="96">

# NullScript documentation

The source of **[nullscript.js.org](https://nullscript.js.org)**: guides, a keyword reference, and a playground that runs the real compiler in your browser.

[Read the docs](https://nullscript.js.org) · [Playground](https://nullscript.js.org/playground) · [Compiler](https://github.com/nullscript-lang/nullscript) · [VS Code extension](https://github.com/nullscript-lang/nullscript-intelligence)

<a href="https://nullscript.js.org"><img src="src/public/og-image.png" alt="JavaScript's closest cousin, next to a NullScript example" width="800"></a>

</div>

## What is inside

| | |
| --- | --- |
| **Guides** | From the first program to classes, async code, and tests |
| **Keyword search** | Find a word in either language, with a way to remember it |
| **Reference** | Every command, setting, and error message, and the full syntax |
| **Playground** | Compiles and runs NullScript in your browser. Samples open in it with one click |
| **Checked samples** | Every code sample is compiled before the site is published |

## Work on it

You need [Node.js](https://nodejs.org) 22 or higher.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the site and reload on every change |
| `npm test` | Compile every code sample |
| `npm run build` | Build the site and check its links |
| `npm run preview` | Look at the finished build |
| `npm run update:compiler` | Refresh the playground after a compiler change |

Pages are Markdown files in `src/`, and every page has an **Edit this page** link. The site is built with [VitePress](https://vitepress.dev).

Read the [contributing guide](https://nullscript.js.org/community/contribute) before you open a pull request.

[MIT license](https://github.com/nullscript-lang/nullscript/blob/main/LICENSE)
