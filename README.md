<div align="center">
  <img src="./src/public/logo.png" alt="NullScript Logo" width="128" height="128">
  <h1 align="center">
    NullScript
  </h1>

  <p align="center">
    JavaScript, but it says whatever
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
echo 'speak.say("Hello, NullScript!");' > hello.ns

# Run it
nsc run hello.ns
```

## What is NullScript?

NullScript replaces JavaScript keywords and compiles to ordinary JavaScript:

- `function` → `run`
- `const` → `fixed`
- `console.log` → `speak.say`
- `if` → `whatever`
- `true` → `yes`
- `false` → `no`

## Develop

```bash
npm install
npm run dev
npm test
```

`npm test` compiles every NullScript sample. After changing the compiler, run `npm run update:compiler`.
