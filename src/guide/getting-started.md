---
description: "Create a NullScript project, run it, make a mistake, and compile it to JavaScript."
---

# Quick start

Make a small project, run it, and compile it. You need [NullScript installed](./installation.md).

## 1. Create a project

```bash
nsc init my-app
cd my-app
```

This creates:

```
my-app/
├── src/
│   ├── main.ns
│   └── greet.ns
├── tests/
│   └── greet.test.ns
├── .gitignore
├── nsconfig.json
└── package.json
```

## 2. Run it

```bash
nsc run src/main.ns
```

```
Hello, NullScript!
```

## 3. Change it

Replace `src/main.ns` with this:

```nullscript
importing { greet } from "./greet.ns";

constant guests = ["Ada", "Linus", ""];

foreach (constant guest outof guests) {
  incase (guest equals "") {
    terminal.warn("Skipping an empty name");
    continueon;
  }
  terminal.log(greet(guest));
}
```

Run it again. You should see two greetings and a warning.

## 4. Make a mistake

Change `constant` to `const` and run it once more:

```
❌ Use 'constant' instead of the JavaScript keyword 'const'.
   src/main.ns:3:1 (javascript-keyword)
   3 │ const guests = ["Ada", "Linus", ""];
     │ ^^^^^
   Try: Run 'nsc convert' to translate a whole JavaScript file.
```

The compiler shows where the problem is and what to write. Change it back.

## 5. Compile it

```bash
nsc build
node dist/main.js
```

`dist/main.js` is ordinary JavaScript:

```javascript
import { greet } from "./greet.js";

const guests = ["Ada", "Linus", ""];

for (const guest of guests) {
  if (guest === "") {
    console.warn("Skipping an empty name");
    continue;
  }
  console.log(greet(guest));
}
```

## 6. Work on it

```bash
nsc dev src --run-on-save
```

Every time you save, the file is compiled and run. Press Ctrl+C to stop.

## Next

- [How keywords work](./basic-concepts.md) explains when a word is a keyword
- [Variables and values](../language/values.md) starts the language guide
- [Keywords](../reference/keywords.md) lists every word
