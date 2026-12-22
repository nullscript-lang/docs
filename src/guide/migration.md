# Convert existing code

`nsc convert` rewrites a JavaScript file as NullScript, so you can move a project over one file at a time.

## Convert a file

Pass the file to `nsc convert`:

```bash
nsc convert src/math.js
```

This turns `src/math.js`

```javascript
function add(a, b) {
  return a + b;
}

export { add };
```

into `src/math.ns`:

```nullscript
run add(a, b) {
  return a + b;
}

share { add };
```

The command compiles the result back and compares it with your original. If the two differ, it stops and writes nothing. It also never overwrites an existing `.ns` file unless you pass `--force`.

### When a file cannot be converted

JavaScript names that mean something else in NullScript have to be renamed first. The command lists every one:

```
❌ src/shapes.js:4:7 'kind' is a reserved NullScript keyword. Rename it before converting.
```

TypeScript files can only be converted when they contain no type syntax.

## Migrate a project

1. Install NullScript: `npm install --save-dev nullscript`
2. Create the configuration: `npx nsc config --generate`
3. Convert one file, then delete the original `.js` file.
4. Build and run your tests:

```bash
npx nsc build
npm test
```

5. Repeat. Files you have not converted stay in JavaScript.

Imports between converted files use the `.ns` extension:

```nullscript
use { add } from './math.ns';
```

## Common migration patterns

### Function declarations

```nullscript
run calculateTotal(items) {
  return items.length;
}

fixed process = (data) => data;
```

```javascript
function calculateTotal(items) {
  return items.length;
}

const process = (data) => data;
```

### Variable declarations

```nullscript
fixed MAX_RETRIES = 3;
let currentAttempt = 0;
```

```javascript
const MAX_RETRIES = 3;
let currentAttempt = 0;
```

### Console methods

```nullscript
speak.say("Info message");
speak.scream("Error message");
speak.yell("Warning message");
```

```javascript
console.log("Info message");
console.error("Error message");
console.warn("Warning message");
```

### Control flow

```nullscript
whatever (condition) {
  first();
} otherwise whatever (otherCondition) {
  second();
} otherwise {
  third();
}
```

```javascript
if (condition) {
  first();
} else if (otherCondition) {
  second();
} else {
  third();
}
```

### Boolean values

```nullscript
fixed isActive = yes;
fixed isHidden = no;
```

```javascript
const isActive = true;
const isHidden = false;
```

## Potential issues and solutions

### Issue 1: module system differences

**Problem**: NullScript uses `use`/`share` instead of `require`/`module.exports`

**Solution**: Update import/export statements consistently across your project

### Issue 2: keyword conflicts

**Problem**: Reserved keywords such as `kind` or `model` cannot be variable names

**Solution**: Rename the variable. Property names like `event.kind` are fine. See the [reserved keywords](../reference/keywords.md#reserved-keywords)

### Issue 3: build process integration

**Problem**: Build tools need to handle `.ns` files

**Solution**: Use NullScript CLI to compile before your main build process

## Migration examples

### Example 1: Express.js server

```javascript
// server.js → server.ns
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

Convert to:

```nullscript
// server.ns
use express from 'express';
fixed app = express();

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(3000, () => {
  speak.say('Server running on port 3000');
});
```

### Example 2: React component

```javascript
// Button.js → Button.ns
import React from "react";

const Button = ({ children, onClick, disabled = false }) => {
  return (
    <button onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};

export default Button;
```

Convert to:

```nullscript
// Button.ns
use React from 'react';

fixed Button = ({ children, onClick, disabled = no }) => {
  return (
    <button onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};

share default Button;
```

## Next

- [JavaScript compatibility](./javascript-compatibility.md) lists what differs from JavaScript
- [Keywords](../reference/keywords.md) lists every word
