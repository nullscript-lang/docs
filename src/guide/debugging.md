# Testing and debugging

## Read an error

`nsc run` points errors at your `.ns` file:

```
src/price.ns:4
    throwout anew Error("No price");
             ^

Error: No price
    at total (src/price.ns:4:14)
```

Because every line stays on the same line, this also holds for `nsc build` output, even without source maps.

## Print values

```nullscript
terminal.log("user", user);
terminal.table(users);
terminal.time("load");
load();
terminal.timeEnd("load");
```

## Pause the program

Stop at a line and look around:

```bash
nsc debug src/main.ns --breakpoint 12
```

| Type | To |
| --- | --- |
| `cont` | Continue to the breakpoint |
| `next` | Run the next line |
| `step` | Go into a function |
| `exec name` | Print a variable |
| `.exit` | Quit |

You can also write `debugnow;` in your code. It pauses when a debugger is attached.

## Use browser tools

```bash
nsc build src --source-map
```

The browser then shows your `.ns` files in its debugger.

## Find slow code

```bash
nsc debug src/main.ns --profile
```

Open the recorded `.cpuprofile` file in the Performance panel of Chrome DevTools.

## Write a test

Node.js has a test runner built in, so you need no package:

```nullscript
importing { test } from "node:test";
importing assert from "node:assert/strict";
importing { total } from "../src/price.ns";

test("adds tax", () => {
  assert.equal(total(100), 120);
});
```

A project made with `nsc init` runs its tests with `npm test`. It compiles `src` and `tests`, then starts the runner:

```bash
nsc build src --outDir dist/test/src
nsc build tests --outDir dist/test/tests
node --test dist/test/tests/*.test.js
```

Jest, Vitest, and Mocha work the same way: compile first, then run the output.
