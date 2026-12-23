---
description: "Short habits that keep NullScript code easy to read and safe to change."
---

# Best practices

## Prefer constant

Use `constant` unless you reassign the variable. A reader then knows that a `let` will change.

```nullscript
constant limit = 10;
let used = 0;
```

## Pick words or symbols

`a equals b` and `a === b` compile to the same thing. Choose one style per project. The samples on this site use words for comparisons and `and`, `or`, `not`.

## Use parentheses with not

```nullscript
incase (not (user isinstance Guest)) {
  showAccount();
}
```

## Return early

```nullscript
func price(item) {
  incase (item equals null) return 0;
  incase (item.isFree) return 0;
  return item.cost * item.amount;
}
```

The main case is not indented, and each exception is one line.

## Catch only what you can handle

```nullscript
trythis {
  save(document);
} catchit (error) {
  incase (error.code notequals "ENOSPC") throwout error;
  warnAboutFullDisk();
}
```

## Wait for things together

If two requests do not depend on each other, start both and use `Promise.all`. Waiting for one after the other takes twice as long.

## Never run text as code

`eval` and `Function` run whatever they are given. Use `JSON.parse` for data.

## Keep the output out of Git

Add `dist/` to `.gitignore` and build in your deployment. `nsc init` sets this up.

## Check in CI

```bash
npx nsc check --strict
npx nsc build
npx nsc test
```

`nsc check --strict` fails on warnings as well as errors. `nsc build` fails only on errors, and then writes nothing.
