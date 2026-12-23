---
description: "Use NullScript with npm packages, JavaScript files, bundlers, and React, and see what is not supported."
---

# JavaScript compatibility

NullScript compiles to plain JavaScript, so it works with everything JavaScript works with.

## What works

- Every npm package and Node.js module
- Every browser and runtime that runs the JavaScript features you use
- Modern syntax, including destructuring, spread, optional chaining, private fields, generators, and JSX
- `.ns` and `.js` files side by side in one project

## What does not

- **JavaScript keywords in `.ns` files.** Use the NullScript words. The compiler tells you which.
- **TypeScript syntax.** Type annotations, interfaces, and enums are errors.
- **Decorators.**

NullScript does not add support for new features to old browsers. If your JavaScript would not run there, neither will the output.

## Import between the two

From NullScript, import a JavaScript file with its normal ending:

```nullscript
importing { validate } from "./validators.js";
importing { formatDate } from "./dates.ns";

terminal.log(validate(formatDate(anew Date())));
```

From JavaScript, import the compiled output:

```javascript
import { formatDate } from "../dist/dates.js";
```

`nsc build` compiles `.ns` files only and does not copy `.js` files to the output directory.

## Bundlers

There are no official plugins. Compile first, then point Vite, Webpack, Rollup, or another tool at the output directory:

```json
{
  "scripts": {
    "build": "nsc build src --outDir build && vite build"
  }
}
```

::: warning
Packages on npm that claim to be NullScript plugins or loaders are not made by the NullScript team.
:::

## React and JSX

JSX passes through unchanged, so your bundler handles it after compiling:

```nullscript
importing { useState } from "react";

exporting func Counter() {
  constant [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}
```

`nsc run` cannot run JSX, because Node.js cannot.
