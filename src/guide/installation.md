# Installation

Install the `nsc` command with npm.

## Prerequisites

- Node.js 18 or higher
- npm or **yarn** package manager

## Global installation

Install NullScript globally to use the `nsc` command anywhere:

```bash
npm install -g nullscript
```

Verify the installation:

```bash
nsc --version
```

## Project installation

For project-specific installations:

```bash
# npm
npm install nullscript --save-dev

# yarn
yarn add nullscript --dev

# pnpm
pnpm add -D nullscript
```

## Building from source

If you want to build from source or contribute to NullScript:

### Prerequisites

- Rust 1.82 or higher
- Cargo (comes with Rust)

### Steps

1. Clone the repository:

```bash
git clone https://github.com/nullscript-lang/nullscript.git
cd nullscript
```

2. Build the CLI:

```bash
npm run build
```

## Verify installation

Create a test file `hello.ns`:

```nullscript
fixed greeting = "Hello, NullScript!";
speak.say(greeting);
```

Run it:

```bash
nsc run hello.ns
```

You should see:

```
Hello, NullScript! ```

## IDE support

### VS Code

Install the [NullScript Intelligence](https://marketplace.visualstudio.com/items?itemName=nullscript-lang.nullscript-intelligence) extension. See [VS Code Extension](./vscode-extension.md).

### Other editors

Most editors that support JavaScript syntax highlighting will work well with `.ns` files by associating the file extension with JavaScript mode.

## Next steps

- [Write your first program →](../guide/getting-started.md)
- [Learn the basic concepts →](../guide/basic-concepts.md)
- [Learn the best practices →](../guide/best-practices.md)
- [Explore the language reference →](../reference/keywords.md)
