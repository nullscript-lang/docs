---
description: "Catch and raise errors in NullScript with trythis, catchit, finallydo, and throwout."
---

# Errors

This page is about errors in your program. For messages from the compiler, see [error messages](../reference/errors.md).

## Catch an error

```nullscript
trythis {
  constant settings = JSON.parse(text);
  apply(settings);
} catchit (error) {
  terminal.error("The settings are broken:", error.message);
} finallydo {
  closeFile();
}
```

| NullScript | JavaScript | Runs |
| --- | --- | --- |
| `trythis` | `try` | First |
| `catchit` | `catch` | Only after an error |
| `finallydo` | `finally` | Always, at the end |

Leave out `(error)` when you do not need it. You can leave out `catchit` or `finallydo`, but not both.

## Raise an error

```nullscript
func divide(a, b) {
  incase (b equals 0) {
    throwout anew Error("Cannot divide by zero");
  }
  return a / b;
}
```

## React to one kind of error

```nullscript
trythis {
  open(id);
} catchit (error) {
  incase (not (error isinstance NotFound)) throwout error;
  showEmptyPage();
}
```

Throwing an error you did not expect again keeps real bugs visible.

## Errors in async code

`trythis` also catches a rejected promise, as long as you wait for it:

```nullscript
asyncly func load() {
  trythis {
    return awaiting fetch("/api/user");
  } catchit {
    return null;
  }
}
```

Without `awaiting`, the function returns before the request fails, and nothing is caught.
