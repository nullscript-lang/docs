---
description: "Share code between files with importing and exporting, and use npm packages and CommonJS."
---

# Modules

Each file is a module. `exporting` makes something available to other files, and `importing` uses it.

## Export and import

```nullscript
exporting constant tax = 0.2;

exporting func total(price) {
  return price * (1 + tax);
}
```

```nullscript
importing { total, tax as rate } from "./price.ns";

terminal.log(total(100), rate);
```

Write the `.ns` ending in relative imports. The compiler changes it to `.js` in the output.

## A main export

```nullscript
exporting default classdef Cart {
  items = [];
}
```

```nullscript
importing Cart from "./cart.ns";

constant cart = anew Cart();
```

## Everything at once

```nullscript
importing * as price from "./price.ns";

terminal.log(price.total(50));
```

## Packages and Node.js modules

```nullscript
importing express from "express";
importing { readFile } from "node:fs/promises";
importing settings from "./settings.json" with { type: "json" };

constant app = express();
terminal.log(awaiting readFile("notes.txt", "utf8"), settings);
```

## Load on demand

```nullscript
asyncly func openEditor() {
  constant { Editor } = awaiting importing("./editor.ns");
  return anew Editor();
}
```

## Pass exports along

```nullscript
exporting { total } from "./price.ns";
exporting * from "./cart.ns";
exporting { default as Cart } from "./cart.ns";
```

## About the current file

`importing.meta` is `import.meta`:

```nullscript
terminal.log(importing.meta.url);
```

## CommonJS

`require` and `module.exports` work in files without `importing` or `exporting`:

```nullscript
constant { join } = require("node:path");

module.exports = { file: join("a", "b") };
```

`nsc run` picks the right module type for each file. For compiled output, Node.js decides from `package.json`, so add `"type": "module"` to use `importing`. `nsc init` does this for you.
