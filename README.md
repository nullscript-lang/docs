<div align="center">
  <img src="./src/public/logo.png" alt="NullScript Logo" width="128" height="128">
  <h1 align="center">
    NullScript
  </h1>

  <p align="center">
    JavaScript's closest cousin
  </p>

  <p align="center">
    <a href="https://nullscript.js.org">Documentation</a>
    ·
    <a href="https://nullscript.js.org/examples/basic.html">Examples</a>
    ·
    <a href="https://nullscript.js.org/reference/keywords.html">Keywords</a>
  </p>
</div>

## Quick Start

```bash
# Install NullScript CLI
npm install -g nullscript

# Create your first program
echo 'terminal.log("Hello, NullScript!");' > hello.ns

# Run it
nsc run hello.ns
```

## What is NullScript?

NullScript replaces JavaScript keywords and compiles to ordinary JavaScript:

- `function` → `func`
- `const` → `constant`
- `if` → `incase`
- `async` → `asyncly`
- `console.log` → `terminal.log`
- `true` → `truthy`

## Develop

```bash
npm install
npm run dev
npm test
```

`npm test` compiles every NullScript sample. After changing the compiler, run `npm run update:compiler`.
