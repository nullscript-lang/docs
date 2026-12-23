---
description: "Repeat work in NullScript with foreach, whilst, breakout, and continueon."
---

# Loops

## Go through a collection

```nullscript
constant cats = ["Tom", "Kit"];

foreach (constant cat outof cats) {
  terminal.log(cat);
}
```

`foreach` is `for`, and `outof` is `of`: take one cat out of the cats.

## Count

```nullscript
foreach (let i = 0; i below 3; i++) {
  terminal.log(i);
}
```

`foreach` covers every kind of `for` loop, including this one.

## Go through property names

```nullscript
constant prices = { tea: 2, cake: 4 };

foreach (constant item within prices) {
  terminal.log(item, prices[item]);
}
```

## Repeat while something is true

```nullscript
whilst (queue.length above 0) {
  serve(queue.shift());
}

do {
  roll();
} whilst (dice notequals 6);
```

The second form always runs at least once.

## Skip or stop

```nullscript
foreach (constant cat outof cats) {
  incase (cat.isAsleep) continueon;
  incase (food equals 0) breakout;
  feed(cat);
}
```

`continueon` moves to the next round. `breakout` leaves the loop.

## Leave an outer loop

Labels work as in JavaScript:

```nullscript
search: foreach (constant row outof rows) {
  foreach (constant cell outof row) {
    incase (cell equals target) breakout search;
  }
}
```

## Wait inside a loop

```nullscript
asyncly func readAll(stream) {
  foreach awaiting (constant chunk outof stream) {
    process(chunk);
  }
}
```
