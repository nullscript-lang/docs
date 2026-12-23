---
description: "What each NullScript compiler error and warning means, and how to fix it."
---

# Error messages

`nsc check`, `nsc build`, the playground, and the [VS Code extension](../guide/vscode-extension.md) report problems in the same words:

```
❌ You cannot change 'limit', because it is a constant.
   src/main.ns:3:1 (constant-changed)
   3 │ limit = 4;
     │ ^^^^^
   Try: If it should change, declare it with 'let' on line 1.
```

The first line says what is wrong, `Try` says what to do, and the word in parentheses is the code used on this page. All problems are shown in one run.

- **Errors** (❌) stop `nsc build` and `nsc run`, because the program could not work.
- **Warnings** (⚠️) are likely mistakes. They stop only `nsc check --strict`.

## Errors

| Code | Meaning | Fix |
| --- | --- | --- |
| `constant-changed` | A `constant` or an import gets a new value | Declare it with `let` |
| `already-declared` | A name is declared twice in one place | Rename one |
| `used-too-early` | A `let`, `constant`, or `classdef` is used above its declaration | Move the declaration up |
| `missing-superior` | `construct` in a class with a parent never calls `superior` | Call `superior();` first |
| `missing-export` | The other file does not export that name | Check the spelling, or export it |
| `missing-file` | The imported `.ns` file does not exist | Check the path |
| `invalid-syntax` | The code breaks a rule of the language | Follow the text after `Try` |

A missing file is only a warning when the import ends in `.js`, because another tool may create it.

## Warnings

| Code | Meaning | Fix |
| --- | --- | --- |
| `unknown-name` | Nothing with this name exists | Check the spelling or import it |
| `unused-name` | A variable, function, class, or import is never used | Remove it, or start its name with `_` |
| `forgotten-awaiting` | An `asyncly` function is called without waiting | Add `awaiting`, or `voiding` if that is intended |
| `never-runs` | Code follows a `return`, `throwout`, `breakout`, or `continueon` | Remove it |
| `assignment-in-condition` | `incase (a = b)` changes `a` | Use `equals` |
| `constant-condition` | A condition is always the same | Compare a variable |
| `loose-comparison` | `==` or `!=` converts types first | Use `equals` or `notequals` |
| `never-equal` | Nothing equals `NaN` | Use `Number.isNaN` |
| `compared-to-itself` | Both sides are the same name | Change one side |
| `unused-result` | A comparison stands alone, as in `a equals 1;` | Use `=` to store a value |
| `unknown-type` | `typename` never gives this text | Check the spelling |
| `misplaced-not` | `not a isinstance B` applies `not` to `a` only | Write `not (a isinstance B)` |
| `missing-breakout` | A `case` continues into the next one | Add `breakout`, or a comment if that is intended |
| `repeated-case` | Two `case` branches have the same value | Remove one |
| `repeated-key` | An object has the same key twice | Remove one |
| `hidden-error` | `catchit` has an empty block | Handle the error, or explain it in a comment |
| `runs-text` | `eval` runs text as code | Use `JSON.parse` for data |

`==` with `null` is allowed, because it is a common way to find both `null` and `undefined`. Unused names at the top of a file without imports or exports are not reported, since a page may share them.

## Warnings with type information

Only the VS Code extension reports these.

| Code | Meaning |
| --- | --- |
| `unknown-property` | A property name is misspelled |
| `wrong-value-count` | A function gets too many or too few values |
| `not-a-function` | Something that is not a function is called |
| `not-a-class` | `anew` is used with something that is not a class |
| `not-a-number` | A calculation uses text or an object |
| `never-equal` | The compared values have different types |
| `missing-package` | An imported package is not installed |

## Keywords

### Use 'constant' instead of the JavaScript keyword 'const'

Code: `javascript-keyword`

You wrote a JavaScript keyword. Use the word in the message. To translate a whole file, run [`nsc convert`](../guide/migration.md).

### 'whatever' is now 'incase'

Code: `unknown-keyword`

The file uses keywords from version 2. Run [`nsc upgrade`](../guide/upgrade.md).

### 'constnt' is not a keyword, so 'name' cannot follow it

Code: `unknown-keyword`

Two words stand next to each other and the first is not a keyword. It is usually a typo.

### Cannot use 'truthy' as a name

Code: `reserved-keyword`

The word is [reserved](./keywords.md#reserved-and-contextual-words). Pick another name. For an import, rename it: `importing { truthy as isTruthy }`.

### Unexpected keyword

Code: `reserved-keyword`

A keyword stands where a value should be, as in `x = a and;`. Something is missing before or after it.

### 'awaiting' is only allowed inside an 'asyncly' function

Code: `await-outside-async`

Put `asyncly` before the function that contains it. An inner function needs its own `asyncly`.

### 'statically' is only allowed on the members of a class

Code: `misplaced-static`

Remove it, or move the function into a class.

## Syntax from other languages

### ... is TypeScript syntax

Code: `typescript-syntax`

Remove the type annotation, interface, enum, or modifier. NullScript has no types.

### Decorators are not supported

Code: `unsupported-decorator`

Call the function yourself instead.

## Unfinished code

| Message | Code | Fix |
| --- | --- | --- |
| This '{' is never closed | `unclosed-bracket` | Add the closing bracket |
| Expected ')' to close '(' but found '}' | `mismatched-bracket` | Close the inner bracket first |
| Unexpected '}' | `unexpected-bracket` | Remove it, or add the opening one |
| This string is never closed | `unterminated-string` | Add the quote. For several lines, use backticks |
| This template literal is never closed | `unterminated-template` | Add the backtick |
| This comment is never closed | `unterminated-comment` | Add `*/` |
| This regular expression is never closed | `unterminated-regex` | Add `/` |
| '&lt;div&gt;' is never closed | `unclosed-element` | Add the closing tag |
| Unexpected character | `unexpected-character` | Remove it. It often comes from copied text |

## While converting

### Rename it before converting

Code: `name-conflict`

A name in your JavaScript is reserved in NullScript. Rename it in the JavaScript file.

### ... cannot be expressed in NullScript here

Code: `unsupported-syntax`

The converter could not produce the same program, so it wrote nothing. Please [report it](https://github.com/nullscript-lang/nullscript/issues) with the line.
