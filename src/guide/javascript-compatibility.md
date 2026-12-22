# JavaScript compatibility

NullScript compiles to plain JavaScript, so it works with everything JavaScript works with.

## What is compatible

- Output: every `.ns` file compiles to a standard `.js` file with no runtime library.
- Packages: import any npm package or Node.js module from NullScript.
- Projects: `.ns` and `.js` files can live side by side and import each other's output.
- Syntax: modern JavaScript expressions work unchanged, including arrow functions, destructuring, template literals, spread, optional chaining, classes with private fields, generators, and JSX.

## What is different

NullScript is not a superset of JavaScript. Inside a `.ns` file:

- Statements use NullScript keywords. `function`, `const`, `if`, `else`, `class`, `try`, `catch`, and `finally` at the start of a line are errors, and the compiler tells you which keyword to use instead.
- [Reserved keywords](../reference/keywords.md#reserved-keywords) such as `model`, `kind`, and `more` cannot be variable names.
- TypeScript syntax is not supported.

```
❌ src/main.ns:3:1 Use 'fixed' instead of the JavaScript keyword 'const'.
```

To bring existing JavaScript over, [convert it](./migration.md) instead of renaming the file.

## How Code is translated

The compiler reads your code as tokens and only translates keywords in keyword positions. Strings, comments, regular expressions, and property names are never changed, and every line stays on the same line.

```nullscript
run describe(text) {
  fixed isEmpty = text.length is 0;
  return isEmpty ? "text is empty" : text.list;
}
```

compiles to:

```javascript
function describe(text) {
  const isEmpty = text.length === 0;
  return isEmpty ? "text is empty" : text.list;
}
```

Here `text` is a parameter, so it keeps its name. Where you have not declared your own `text`, it means the global `String`.

## Importing between files

Relative imports ending in `.ns` are rewritten to `.js` in the output:

```nullscript
use { formatDate } from './utils.ns';
use { validate } from './validators.js';

speak.say(validate(formatDate(fresh clock())));
```

A JavaScript file imports the compiled output:

```javascript
import { formatDate } from "../dist/utils.js";
```

## Frameworks and build tools

There are no official bundler plugins. Compile first, then point your tool at the output directory:

```json
{
  "scripts": {
    "build": "nsc build src --outDir dist && vite build"
  }
}
```

JSX is passed through unchanged, so a React project needs its bundler to process the compiled files:

```nullscript
use { useState } from 'react';

share run Counter() {
  fixed [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}
```

A plain Node.js server needs no bundler:

```nullscript
use express from 'express';

fixed app = express();

app.get('/api/users', (request, response) => {
  response.json([{ name: 'Alice' }]);
});

app.listen(3000, () => speak.say('Server running'));
```

## Debugging

- `nsc run` reports errors at the original `.ns` line and column.
- `nsc build --source-map` writes a source map next to every output file.
- `nsc debug` starts the Node.js debugger. Line numbers match your source.

## Next steps

- [Migration Guide](./migration.md)
- [Keywords Reference](../reference/keywords.md)
- [Playground](../playground.md)
