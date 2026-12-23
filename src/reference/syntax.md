---
description: "All NullScript syntax on one page, from variables and loops to classes and modules."
---

# Syntax

Every construct on one page. For single words, see [Keywords](./keywords.md).

## Variables

```nullscript
constant name = "Ada";
let count = 0;
constant { id, tags = [] } = item;
constant [first, ...rest] = list;
```

## Functions

```nullscript
func add(a, b = 0) {
  return a + b;
}

constant square = (n) => n * n;
constant logged = func(value) {
  terminal.log(value);
};

func* numbers() {
  yielding 1;
  yielding 2;
}
```

## Conditions

```nullscript
incase (a equals b) {
  one();
} orelse incase (a above b and not c) {
  two();
} orelse {
  three();
}

switchon (value) {
  case 1:
    one();
    breakout;
  bydefault:
    other();
}

constant label = isOpen ? "open" : "closed";
```

## Loops

```nullscript
foreach (constant item outof items) use(item);
foreach (constant key within object) use(key);
foreach (let i = 0; i below 10; i++) use(i);

whilst (isRunning) {
  incase (shouldSkip) continueon;
  incase (shouldStop) breakout;
}

do {
  step();
} whilst (isRunning);
```

## Errors

```nullscript
trythis {
  risky();
} catchit (error) {
  throwout anew Error("Failed", { cause: error });
} finallydo {
  cleanUp();
}
```

## Classes

```nullscript
classdef Circle extending Shape {
  radius = 1;
  #id = 0;
  statically count = 0;

  construct(radius) {
    superior();
    thisone.radius = radius;
  }

  getter area() {
    return Math.PI * thisone.radius ** 2;
  }

  setter area(value) {
    thisone.radius = Math.sqrt(value / Math.PI);
  }

  asyncly save() {
    awaiting store(thisone);
  }

  statically unit() {
    return anew Circle(1);
  }
}
```

## Async

```nullscript
asyncly func load(url) {
  constant response = awaiting fetch(url);
  return response.json();
}

constant ping = asyncly () => awaiting load("/ping");
```

## Modules

```nullscript
importing main, { helper as help } from "./main.ns";
importing * as tools from "./tools.ns";
importing "./setup.ns";

exporting constant version = 3;
exporting func start() {}
exporting { help };
exporting * from "./tools.ns";
exporting default main;
```

## Operators

```nullscript
constant same = a equals b;
constant ready = isLoaded and not isBusy or isForced;
constant isText = typename value equals "string";
constant isDate = value isinstance Date;
constant hasName = "name" within value;

deleting value.name;
voiding start();
```

Arithmetic, assignment, and bitwise operators are the same as in JavaScript.

## Comments

```nullscript
// One line

/* Several
   lines */
```

## Semicolons

Optional, with the same rules as JavaScript. This site uses them.

## Files

Source files end in `.ns` and are UTF-8 text. A first line that starts with `#!` is kept, so you can make a compiled script executable.
