---
description: "Declare NullScript variables with constant and let, and use truthy, falsy, text, and built-in names."
---

# Variables and values

## Declare a variable

Use `constant` for a value that never gets reassigned and `let` for one that does:

```nullscript
constant name = "Ada";
let score = 0;

score = score + 10;
```

| NullScript | JavaScript | Can be reassigned |
| --- | --- | --- |
| `constant` | `const` | No |
| `let` | `let` | Yes |
| `var` | `var` | Yes. Avoid it in new code |

A `constant` object can still change on the inside. Only the variable itself is fixed.

## Values

```nullscript
constant isOpen = truthy;
constant isClosed = falsy;
constant winner = null;
constant age = 36;
constant title = "Countess";
constant tags = ["math", "poetry"];
constant person = { name: "Ada", born: 1815 };
```

`truthy` is `true` and `falsy` is `false`. They are exact values, not a loose check.

## Text

Strings and template literals work as in JavaScript:

```nullscript
constant name = "Ada";

terminal.log(`Hello, ${name}. You have ${2 + 3} messages.`);
```

## Take values apart

```nullscript
constant person = { name: "Ada", born: 1815 };
constant { name, born: year } = person;
constant [first, ...rest] = [1, 2, 3];

terminal.log(name, year, first, rest);
```

## Built-in names

Names that come with JavaScript keep their spelling:

```nullscript
constant now = anew Date();
constant unique = anew Set([1, 1, 2]);
constant largest = Math.max(4, 8);

setTimeout(() => terminal.log(now, unique, largest), 100);
```

## Delete a property

```nullscript
constant user = { name: "Ada", password: "secret" };

deleting user.password;
```
