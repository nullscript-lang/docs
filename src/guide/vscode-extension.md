# VS Code

The NullScript Intelligence extension adds highlighting, completion, and hover documentation for `.ns` files.

## Install

1. Open the Extensions view in VS Code
2. Search for `NullScript Intelligence`
3. Select Install

You can also install it from the [Marketplace](https://marketplace.visualstudio.com/items?itemName=nullscript-lang.nullscript-intelligence).

## What it adds

| Feature | Details |
| --- | --- |
| Highlighting | Keywords, strings, template literals, regular expressions, and numbers |
| Completion | Every keyword, the methods after `terminal.`, and Node.js modules after `from` |
| Hover | The JavaScript word, how to remember it, and an example |
| Snippets | Common structures such as functions, classes, and loops |

Hover text and completion ignore strings and comments.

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
| `nullscript.completion.enabled` | `true` | Show completions |
| `nullscript.hover.enabled` | `true` | Show documentation on hover |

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

### Errors are not shown in the editor

The extension does not check your code. Run `nsc build` or `nsc dev src` in the terminal to see problems.

## Work on the extension

The source is in the [nullscript-intelligence](https://github.com/nullscript-lang/nullscript-intelligence) repository.

```bash
git clone https://github.com/nullscript-lang/nullscript-intelligence.git
cd nullscript-intelligence
npm install
npm test
```

Press F5 in VS Code to start a second window with your version of the extension.
