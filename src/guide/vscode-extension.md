---
description: "Types on hover, live errors, completion, and snippets for NullScript in VS Code."
---

# VS Code

The NullScript Intelligence extension explains your code on hover, reports mistakes while you type, and completes names in `.ns` files.

## Install

1. Open the Extensions view in VS Code
2. Search for `NullScript Intelligence`
3. Select Install

You can also install it from the [Marketplace](https://marketplace.visualstudio.com/items?itemName=nullscript-lang.nullscript-intelligence).

## What it adds

| Feature | Details |
| --- | --- |
| Hover | The type and documentation of every name, including built-ins, Node.js modules, and your own files. Keywords, symbols, numbers, and regular expressions are explained too |
| Problems | The [errors and warnings](../reference/errors.md) of `nsc check` while you type, plus mistakes that need type information |
| Quick fixes | Replaces a misspelled name or a JavaScript keyword |
| Completion | Names, members, imports, and keywords |
| Parameter hints | What a function takes, while you write the call |
| Go to definition | Works across files |
| Highlighting | Keywords, strings, template literals, regular expressions, and numbers |
| Snippets | Common structures such as functions, classes, and loops |

You do not have to install `nsc` or Node.js for this. Everything runs inside VS Code and nothing leaves your computer.

## Better types

Types are found automatically. To add what cannot be guessed, write a comment above the function:

```nullscript
/**
 * Adds tax to a price.
 * @param {number} price Without tax
 * @returns {number}
 */
func withTax(price) {
  return price * 1.2;
}

terminal.log(withTax(10));
```

The text appears whenever you hover over `withTax`.

## Snippets

Type a prefix and press Tab.

| Prefix | Creates |
| --- | --- |
| `func`, `asyncly` | A function or async function |
| `classdef` | A class with a constructor |
| `incase`, `incaseelse` | An if statement, with or without else |
| `foreach`, `foreachi` | A loop over values or with a counter |
| `whilst` | A while loop |
| `switchon` | A switch statement |
| `trythis` | A try and catch block |
| `importing`, `exporting` | An import or export |
| `observer-pattern` | A class that notifies observers |
| `event-handler` | A class with `on`, `off`, and `emit` |
| `api-handler` | A request handler with error handling |

You can also type the JavaScript word. `const` suggests `constant`.

## Settings

| Setting | Default | Purpose |
| --- | --- | --- |
| `nullscript.hover.enabled` | `true` | Show details on hover |
| `nullscript.completion.enabled` | `true` | Show completions |
| `nullscript.validation.enabled` | `true` | Report mistakes while typing |
| `nullscript.validation.types` | `true` | Also report mistakes that need type information |

## Problems

### Nothing is highlighted

Check that the file ends in `.ns` and that the language in the status bar is NullScript. If another extension claims `.ns` files, add this to your settings:

```json
{
  "files.associations": {
    "*.ns": "nullscript"
  }
}
```

### A package has no details

Its types are not installed. For most packages, `npm install --save-dev @types/<name>` adds them.

### A warning is wrong

Turn off `nullscript.validation.types` to keep only the checks of `nsc check`, and please [report it](https://github.com/nullscript-lang/nullscript-intelligence/issues).

## Work on the extension

The source is in the [nullscript-intelligence](https://github.com/nullscript-lang/nullscript-intelligence) repository.

```bash
git clone https://github.com/nullscript-lang/nullscript-intelligence.git
cd nullscript-intelligence
npm install
npm test
```

Press F5 in VS Code to start a second window with your version of the extension.
