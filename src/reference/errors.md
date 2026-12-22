# Error messages

The compiler reports every problem in one run, in this form:

```
❌ file:line:column message
```

`nsc build` writes nothing until all of them are fixed. In JSON output, each problem also has the code shown below.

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
