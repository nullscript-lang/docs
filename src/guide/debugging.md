---
description: "Read errors, pause a NullScript program, record a CPU profile, and write tests with nsc test."
---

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

The test runner is built in, so you need no package:

```nullscript
importing { test } from "node:test";
importing assert from "node:assert/strict";
importing { total } from "../src/price.ns";

test("adds tax", () => {
  assert.equal(total(100), 120);
});
```

Save it as `tests/price.test.ns` and run:

```bash
nsc test
```

It compiles `src` and `tests` into `dist/test`, then runs every file that ends in `.test.ns`.

Jest, Vitest, and Mocha work the same way: compile first, then run the output.
