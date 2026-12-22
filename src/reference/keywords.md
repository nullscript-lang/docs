# Keywords

Each NullScript word and the JavaScript it becomes.

## Core language keywords

### Functions and variables

| NullScript | JavaScript | Example                   |
| ---------- | ---------- | ------------------------- |
| `run`      | `function` | `run greet(name) { ... }` |
| `fixed`    | `const`    | `fixed PI = 3.14159;`     |
| `let`      | `let`      | `let counter = 0;`        |
| `var`      | `var`      | `var legacy = "old";`     |

### Control flow

| NullScript  | JavaScript | Example                         |
| ----------- | ---------- | ------------------------------- |
| `whatever`  | `if`       | `whatever (condition) { ... }`  |
| `otherwise` | `else`     | `otherwise { ... }`             |
| `since`     | `for`      | `since (let i = 0; i less 3; i++) { ... }` |
| `when`      | `while`    | `when (condition) { ... }`      |
| `switch`    | `switch`   | `switch (value) { ... }`        |
| `case`      | `case`     | `case "value":`                 |
| `done`      | `default`  | `done:`                         |
| `stop`      | `break`    | `stop;`                         |
| `keepgoing` | `continue` | `keepgoing;`                    |

### Modules

| NullScript | JavaScript | Example                 |
| ---------- | ---------- | ----------------------- |
| `use`      | `import`   | `use fs from 'fs';`     |
| `share`    | `export`   | `share { myFunction };` |

### Error handling

| NullScript | JavaScript | Example                |
| ---------- | ---------- | ---------------------- |
| `test`     | `try`      | `test { ... }`         |
| `grab`     | `catch`    | `grab (error) { ... }` |
| `atLast`   | `finally`  | `atLast { ... }`       |
| `trigger`  | `throw`    | `trigger fresh fail();` |

### Classes and objects

| NullScript | JavaScript    | Example                        |
| ---------- | ------------- | ------------------------------ |
| `model`    | `class`       | `model MyClass { ... }`        |
| `__init__` | `constructor` | `__init__() { ... }`           |
| `inherits` | `extends`     | `model Child inherits Parent`  |
| `fresh`    | `new`         | `fresh MyClass();`             |
| `self`     | `this`        | `self.property`                |
| `parent`   | `super`       | `parent.method();`             |
| `forever`  | `static`      | `run forever method() { ... }` |

### Async programming

| NullScript | JavaScript | Example                     |
| ---------- | ---------- | --------------------------- |
| `later`    | `async`    | `run later fetch() { ... }` |
| `hold`     | `await`    | `let data = hold fetch();`  |

### Boolean values

| NullScript | JavaScript | Example                |
| ---------- | ---------- | ---------------------- |
| `yes`      | `true`     | `fixed isValid = yes;` |
| `no`       | `false`    | `fixed isValid = no;`  |

### Other keywords

| NullScript | JavaScript   | Example                               |
| ---------- | ------------ | ------------------------------------- |
| `remove`   | `delete`     | `remove obj.property;`                |
| `what`     | `typeof`     | `what value`                          |
| `kind`     | `instanceof` | `whatever (obj kind Array) { ... }`   |
| `inside`   | `in`         | `whatever ("key" inside obj) { ... }` |
| `part`     | `of`         | `since (fixed item part items) { ... }` |
| `nothing`  | `void`       | `nothing 0`                           |
| `using`    | `with`       | `using (obj) { ... }` (not allowed in modules) |
| `freeze`   | `debugger`   | `freeze;`                             |
| `pause`    | `yield`      | `pause value;`                        |
| `getter`   | `get`        | `getter property() { ... }`           |
| `setter`   | `set`        | `setter property(value) { ... }`      |

## Examples

### Variable declarations

```nullscript
// Constants
fixed name = "Alice";
fixed age = 25;
fixed skills = ["JavaScript", "Rust", "NullScript"];

// Variables
let score = 0;
let isPlaying = yes;

// Legacy variables (avoid when possible)
var oldStyle = "not recommended";
```

### Function definitions

```nullscript
// Regular function
run calculateArea(length, width) {
  return length * width;
}

// Arrow function (same syntax as JavaScript)
fixed multiply = (a, b) => a * b;

// Async function
run later fetchUserData(id) {
  let response = hold pull(`/api/users/${id}`);
  return hold response.json();
}

// Class method
model Calculator {
  run add(a, b) {
    return a + b;
  }

  run forever multiply(a, b) {
    return a * b;
  }
}
```

### Control flow examples

```nullscript
// Conditional statements
whatever (age moreeq 18) {
  speak.say("You can vote!");
} otherwise whatever (age moreeq 16) {
  speak.say("You can drive!");
} otherwise {
  speak.say("You're still young!");
}

// Loops
since (let i = 0; i less 10; i++) {
  speak.say(`Count: ${i}`);
}

since (fixed item part ["apple", "banana", "cherry"]) {
  speak.say(`Fruit: ${item}`);
}

// While loop
let count = 0;
when (count less 5) {
  speak.say(`Count: ${count}`);
  count++;
}
```

### Error handling

```nullscript
run safeDivision(a, b) {
  test {
    whatever (b is 0) {
      trigger fresh fail("Cannot divide by zero!");
    }
    return a / b;
  } grab (error) {
    speak.scream(`Error: ${error.message}`);
    return null;
  } atLast {
    speak.say("Division operation completed");
  }
}
```

## Console methods

Console words are only keywords directly after `speak.`:

| NullScript | JavaScript | Purpose |
| --- | --- | --- |
| `speak.say` | `console.log` | Print a message |
| `speak.yell` | `console.warn` | Print a warning |
| `speak.scream` | `console.error` | Print an error |
| `speak.whisper` | `console.info` | Print info |
| `speak.peek` | `console.debug` | Print debug output |
| `speak.check` | `console.assert` | Print if a condition is false |
| `speak.show` | `console.table` | Print a table |
| `speak.time` | `console.time` | Start a timer |
| `speak.stoptimer` | `console.timeEnd` | Stop a timer |
| `speak.backtrace` | `console.trace` | Print a stack trace |

Run `nsc keywords --category "Console Methods"` for the rest.

## Clearer aliases

These words mean exactly the same as the original keyword. Use whichever reads better; both keep working:

| Alias | Same as | JavaScript |
| --- | --- | --- |
| `each` | `since` | `for` |
| `during` | `when` | `while` |
| `fallback` | `done` | `default` |
| `attempt` | `test` | `try` |
| `atlast` | `atLast` | `finally` |
| `above` | `more` | `>` |
| `below` | `less` | `<` |
| `atleast` | `moreeq` | `>=` |
| `atmost` | `lesseq` | `<=` |
| `kindof` | `what` | `typeof` |
| `isa` | `kind` | `instanceof` |
| `among` | `part` | `of` |
| `shared` | `forever` | `static` |
| `within` | `using` | `with` |
| `breakpoint` | `freeze` | `debugger` |

```nullscript
each (fixed user among users) {
  whatever (user.age atleast 18 and kindof user.name is "string") {
    speak.say(user.name);
  }
}

during (attempts below 3) {
  attempt {
    connect();
    stop;
  } grab (error) {
    attempts++;
  }
}
```

Aliases are contextual: you can still name a variable or function `each`, `above`, or `shared`. To tell a loop from a function call, `each` needs a declaration such as `each (let i = 0; ...)`, and the body of `during` or `within` must start on the same line or use braces. `nsc convert` writes the original keywords.

## How keywords are matched

Every word belongs to one of four groups.

### Reserved keywords

These cannot be names of variables, functions, parameters, classes, or imports:

`run`, `return`, `let`, `fixed`, `var`, `share`, `use`, `whatever`, `otherwise`, `since`, `when`, `switch`, `case`, `fresh`, `model`, `inherits`, `trigger`, `hold`, `null`, `yes`, `no`, `is`, `isnt`, `more`, `less`, `moreeq`, `lesseq`, `and`, `or`, `not`, `what`, `kind`, `inside`, `nothing`

They are always allowed as property names:

```nullscript
fixed event = { kind: "click", model: "button" };
speak.say(event.kind);
```

### Contextual keywords

These are keywords only in one position, so you can use them as names everywhere else. Examples are `test` before `{`, `done` before `:` in a `switch`, and `part` inside `since (...)`:

```nullscript
fixed done = no;
test("adds numbers", () => {});
```

### Global names

`list`, `text`, `num`, `json`, `delay`, `pull`, and the other global names stand for JavaScript globals until you declare your own:

```nullscript
run count(list) {
  return list.length;
}

fixed empty = fresh list();
```

Inside `count`, `list` is the parameter. Below it, `list` is `Array`.

### Console names

`say`, `show`, `time`, and the other console methods are keywords only after `speak.`.

## Compatibility notes

- Strings, comments, regular expressions, and property names are never translated
- Every keyword compiles to its exact JavaScript equivalent, including operator precedence: write `not (a kind list)`, because `not a kind list` negates `a` first
- Unlisted JavaScript syntax passes through unchanged
- Line numbers in the output match the source
