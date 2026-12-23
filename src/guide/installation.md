---
description: "Install the nsc command with npm on macOS, Linux, or Windows, for every project or just one."
---

# Installation

You need [Node.js](https://nodejs.org) 18 or higher.

## Install for every project

```bash
npm install -g nullscript
```

Check that it works:

```bash
nsc --version
nsc system
```

## Install in one project

```bash
npm install --save-dev nullscript
```

Then run it with `npx`, or use `nsc` in the `scripts` of `package.json`:

```json
{
  "scripts": {
    "build": "nsc build",
    "start": "nsc run src/main.ns"
  }
}
```

## Try it once

```bash
npx --package nullscript nsc --version
```

Plain `npx nsc` only works inside a project that has `nullscript` installed. Anywhere else, npm looks for a different package named `nsc`.

## Start programs faster with Bun

`nsc run`, `nsc dev`, and `nsc test` use [Bun](https://bun.com) when version 1.5 or newer is installed, and Node.js otherwise. A small program starts about 60 ms sooner with Bun.

Bun supports nearly all of Node.js. If a package needs the real one, choose it for one run or for the whole terminal:

```bash
nsc run --runtime node src/main.ns
export NULLSCRIPT_RUNTIME=node
```

`nsc debug` always uses Node.js.

## Supported systems

The package contains ready-made programs for:

| System | Processor |
| --- | --- |
| macOS | Apple silicon, Intel |
| Linux | x64, arm64 |
| Windows | x64 |

On any other system, build it yourself.

## Build from source

You need [Rust](https://rustup.rs) 1.98 or higher.

```bash
cargo install --git https://github.com/nullscript-lang/nullscript
```

## Editor support

Install the [VS Code extension](./vscode-extension.md) for highlighting and completion. [Other editors](./ide-support.md) need a short setup.

## Next

Write your first program in the [quick start](./getting-started.md).
