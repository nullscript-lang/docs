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

## Supported systems

The package contains ready-made programs for:

| System | Processor |
| --- | --- |
| macOS | Apple silicon, Intel |
| Linux | x64, arm64 |
| Windows | x64 |

On any other system, build it yourself.

## Build from source

You need [Rust](https://rustup.rs) 1.82 or higher.

```bash
cargo install --git https://github.com/nullscript-lang/nullscript
```

## Editor support

Install the [VS Code extension](./vscode-extension.md) for highlighting and completion. [Other editors](./ide-support.md) need a short setup.

## Next

Write your first program in the [quick start](./getting-started.md).
