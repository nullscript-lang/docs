---
description: "What NullScript changes about JavaScript, what stays the same, and where to start."
---

# Introduction

NullScript is JavaScript with different keywords. Each keyword looks like the word it replaces, so if you can read JavaScript, you can read NullScript.

<MorphDemo />

You write `.ns` files. The `nsc` command turns them into ordinary `.js` files that run in Node.js or a browser.

## What changes

- **Keywords.** `const` becomes `constant`, `if` becomes `incase`, `class` becomes `classdef`.
- **Comparison and logic symbols**, if you like. `===` can be written `equals` and `&&` can be written `and`. The symbols still work.
- **`console`** becomes `terminal`. Its methods keep their names, as in `terminal.log`.

## What does not change

- Built-in names: `Array`, `Map`, `Date`, `Math`, `JSON`, `setTimeout`, `fetch`, and all the others
- Strings, comments, regular expressions, and property names
- Brackets, semicolons, arrow functions, destructuring, and template literals
- What your program does

## Is it right for you?

NullScript is a parody language. It is good for side projects, learning how compilers work, and making a code review more interesting.

It does not add types, new features, or speed. The output runs exactly as fast as the JavaScript you would have written.

## Where to start

| You want to | Start here |
| --- | --- |
| Try it without installing anything | [Playground](../playground.md) |
| Write your first program | [Quick start](./getting-started.md) |
| Look up a word | [Keywords](../reference/keywords.md) |
| Convert a JavaScript file | [Convert JavaScript](./migration.md) |
| Update an older NullScript project | [Upgrade from version 2](./upgrade.md) |
