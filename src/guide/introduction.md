# Introduction

NullScript is JavaScript with different words. `if` is `whatever`, `true` is `yes`, and `console.error` is `speak.scream`.

You write `.ns` files. The `nsc` command turns them into ordinary `.js` files that run in Node.js or a browser.

Think of it as JavaScript after someone went over it with a red pen:

<MarkupDemo compact />

## What it does

- Replaces keywords, operators, and common global names
- Leaves strings, comments, regular expressions, and property names alone
- Keeps every line on the same line, so errors and stack traces match your code
- Adds nothing to the output, so there is no runtime library to ship

## Is it right for you?

NullScript is a parody language. It is good for side projects, learning how compilers work, and making a code review more interesting.

It does not add types, new features, or speed. The output runs exactly as fast as the JavaScript you would have written.

## Where to start

| You want to | Start here |
| --- | --- |
| Try it without installing anything | [Playground](../playground.md) |
| Write your first program | [Quick start](./getting-started.md) |
| Convert a JavaScript file | [Convert existing code](./migration.md) |
| Look up a word | [Keywords](../reference/keywords.md) |
