# Basic concepts

If you know JavaScript, you already know NullScript. The structure of a program is the same and only the words change.

## Function declarations

Instead of `function`, use `run`:

```nullscript
run greet(name) {
  return `Hello, ${name}!`;
}
```

This compiles to:

```javascript
function greet(name) {
  return `Hello, ${name}!`;
}
```

## Variable declarations

Use `fixed` for constants and `let` for variables:

```nullscript
fixed PI = 3.14159;
let counter = 0;
```

This compiles to:

```javascript
const PI = 3.14159;
let counter = 0;
```

## Control flow

Express conditions with `whatever` and `otherwise`:

```nullscript
whatever (age >= 18) {
  speak.say("Adult");
} otherwise {
  speak.say("Minor");
}
```

This compiles to:

```javascript
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}
```

## Console output

Use `speak.say()` instead of `console.log()`:

```nullscript
speak.say("Hello, World!");
speak.scream("Error message");
```

This compiles to:

```javascript
console.log("Hello, World!");
console.error("Error message");
```

## What the compiler does

`nsc` reads a `.ns` file word by word and decides whether each word is a keyword from where it stands. `test` before `{` starts a try block, while `test("name")` is a function call.

Everything that is not a keyword goes to the output unchanged. The compiler does not check types or run your code.

## Next

- [Quick start](./getting-started.md) puts these pieces into a program
- [Keywords](../reference/keywords.md) lists every word
