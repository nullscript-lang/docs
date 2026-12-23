---
description: "Wait for promises with asyncly and awaiting, run work in parallel, retry, and read streams."
---

# Async code

`asyncly` marks a function that can wait. `awaiting` waits for a promise and gives you its result.

```nullscript
asyncly func loadUser(id) {
  constant response = awaiting fetch(`/api/users/${id}`);
  incase (not response.ok) {
    throwout anew Error(`Request failed with ${response.status}`);
  }
  return response.json();
}
```

Using `awaiting` in a function that is not `asyncly` is a compile error. At the top level of a module it is allowed.

## Arrow functions and methods

```nullscript
constant ping = asyncly () => awaiting fetch("/ping");

constant api = {
  asyncly status() {
    constant response = awaiting ping();
    return response.status;
  },
};
```

## Wait for several things

Start everything first, then wait once:

```nullscript
asyncly func loadPage(id) {
  constant [user, posts] = awaiting Promise.all([
    loadUser(id),
    loadPosts(id),
  ]);
  return { user, posts };
}
```

`Promise.all` fails when one of them fails. To get every result either way, use `Promise.allSettled`.

## One after another

```nullscript
asyncly func uploadAll(files) {
  foreach (constant file outof files) {
    awaiting upload(file);
  }
}
```

`files.forEach` would not wait, so use a loop.

## Try again

```nullscript
asyncly func retry(action, attempts = 3) {
  foreach (let attempt = 1; attempt atmost attempts; attempt++) {
    trythis {
      return awaiting action();
    } catchit (error) {
      incase (attempt equals attempts) throwout error;
      awaiting anew Promise((resolve) => setTimeout(resolve, 200 * attempt));
    }
  }
}
```

## Give up after a while

```nullscript
asyncly func loadQuickly(url) {
  constant response = awaiting fetch(url, {
    signal: AbortSignal.timeout(5000),
  });
  return response.json();
}
```

## Read a stream

```nullscript
asyncly func* pages(url) {
  whilst (url) {
    constant response = awaiting fetch(url);
    constant page = awaiting response.json();
    yielding page.items;
    url = page.next;
  }
}

asyncly func printAll() {
  foreach awaiting (constant items outof pages("/api/items")) {
    terminal.log(items);
  }
}
```

## Next

- [Errors](../language/errors.md) covers failures in async code
- [Advanced examples](../examples/advanced.md) has a task queue
