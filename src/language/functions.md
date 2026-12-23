---
description: "Write NullScript functions with func, arrow functions, asyncly functions, and generators."
---

# Functions

## Declare a function

```nullscript
func area(width, height = 1) {
  return width * height;
}

terminal.log(area(3, 4));
```

Default values, rest parameters, and destructuring work as in JavaScript.

## Functions as values

```nullscript
constant double = (n) => n * 2;

constant actions = {
  start: func() {
    terminal.log("Started");
  },
  stop() {
    terminal.log("Stopped");
  },
};

[1, 2, 3].map(double).forEach((n) => terminal.log(n));
```

Arrow functions are unchanged. Use `func` for a function without a name.

## Functions that wait

Put `asyncly` in front. See [async code](../guide/async-patterns.md):

```nullscript
asyncly func load(url) {
  constant response = awaiting fetch(url);
  return response.json();
}

constant ping = asyncly () => awaiting load("/ping");
```

## Generators

A generator hands out values one at a time:

```nullscript
func* countdown(from) {
  whilst (from above 0) {
    yielding from;
    from--;
  }
}

foreach (constant n outof countdown(3)) {
  terminal.log(n);
}
```

## Name a parameter func

You can. `func` is a keyword only where a function is declared:

```nullscript
func twice(func) {
  func();
  func();
}
```
