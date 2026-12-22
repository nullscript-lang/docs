# Installation

One command installs `nsc` and a fast runtime for your programs. You need nothing else, not even Node.js.

## macOS and Linux

```bash
curl -fsSL https://nullscript.js.org/install.sh | sh
```

## Windows

Run this in PowerShell:

```powershell
irm https://nullscript.js.org/install.ps1 | iex
```

## Check that it works

Open a new terminal:

```bash
nsc --version
nsc init my-app
```

## Download one file instead

Each [release](https://github.com/nullscript-lang/nullscript/releases/latest) has one file per system. Download it and run it.

| System | File |
| --- | --- |
| macOS, Apple silicon | `nullscript-setup-darwin-arm64` |
| macOS, Intel | `nullscript-setup-darwin-x64` |
| Linux, x64 | `nullscript-setup-linux-x64` |
| Linux, arm64 | `nullscript-setup-linux-arm64` |
| Windows | `nullscript-setup-win32-x64.exe` |

On macOS and Linux, make it executable first:

```bash
chmod +x nullscript-setup-darwin-arm64
./nullscript-setup-darwin-arm64
```

The files are not signed yet. If you download them with a browser, macOS and Windows warn you before the first start. The commands above avoid this.

## What gets installed

Everything goes into `.nullscript` in your home folder. No administrator rights are needed.

| Part | Purpose |
| --- | --- |
| `bin/nsc` | The compiler and every command |
| `runtime/` | [Bun](https://bun.com), which runs your programs. About 140 MB |
| A line in your shell profile, or your user `PATH` on Windows | Lets the terminal find `nsc` |

Each download is compared with its checksum before it is used.

| Option of `nsc setup` | Effect |
| --- | --- |
| `--no-runtime` | Do not install Bun. Programs then run with Node.js |
| `--no-path` | Do not change your `PATH` |

Add them to the install command like this: `curl -fsSL https://nullscript.js.org/install.sh | sh -s -- --no-runtime`. Set `NULLSCRIPT_HOME` to install into another folder.

## Update or remove

```bash
nsc self update
nsc self uninstall
```

## Bun or Node.js

`nsc run`, `nsc dev`, and `nsc test` use Bun when version 1.5 or newer is installed, and Node.js otherwise. Bun starts a small program in about 15 ms, Node.js in about 75 ms.

Bun supports nearly all of Node.js. If a package needs the real one, choose it for one run or for the whole terminal:

```bash
nsc run --runtime node src/main.ns
export NULLSCRIPT_RUNTIME=node
```

`nsc debug` always needs Node.js.

## Install with npm

If you already use Node.js 18 or higher, npm works too. It pins the version for everyone who works on the project:

```bash
npm install --save-dev nullscript
npx nsc --version
```

You can then use `nsc` in the `scripts` of `package.json`. Every command takes about 70 ms longer, because npm starts it through Node.js.

## Build from source

You need [Rust](https://rustup.rs) 1.98 or higher.

```bash
cargo install --git https://github.com/nullscript-lang/nullscript
```

## Editor support

Install the [VS Code extension](./vscode-extension.md) for highlighting and completion. [Other editors](./ide-support.md) need a short setup.

## Next

Write your first program in the [quick start](./getting-started.md).
