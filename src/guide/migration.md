---
description: "Turn JavaScript files into NullScript with nsc convert, one file or a whole project at a time."
---

# Convert JavaScript

`nsc convert` rewrites a JavaScript file as NullScript, so you can move a project over one file at a time.

## Convert a file

```bash
nsc convert src/math.js
```

This turns `src/math.js`

```javascript
export function add(a, b) {
  if (a === undefined) return b;
  return a + b;
}
```

into `src/math.ns`:

```nullscript
exporting func add(a, b) {
  incase (a equals undefined) return b;
  return a + b;
}
```

Comments, blank lines, and formatting stay as they are.

## It checks its own work

Before writing anything, the command compiles the result back and compares it with your file. If a single token differs, it stops and tells you where.

It also never overwrites an existing `.ns` file unless you pass `--force`.

## When a file cannot be converted

A few JavaScript names are reserved in NullScript. The command lists every one with its position:

```
❌ 'constant' is a reserved NullScript keyword. Rename it before converting.
   src/shapes.js:4:7 (name-conflict)
   4 │ const constant = 5;
     │       ^^^^^^^^
```

Rename the variable in the JavaScript file and run the command again. Names like `func` or `equals` are fine.

TypeScript files can only be converted when they contain no type syntax.

## Convert a project

1. Install NullScript with `npm install --save-dev nullscript`
2. Create the configuration with `npx nsc config --generate`
3. Convert one file and delete the original
4. Run `npx nsc build` and your tests
5. Repeat

Files you have not converted stay in JavaScript. See [JavaScript compatibility](./javascript-compatibility.md) for how the two import each other.

## Go back

Run `nsc build`. The output is the JavaScript version of your project, with the same comments and line numbers.
