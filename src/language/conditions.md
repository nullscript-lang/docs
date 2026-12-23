---
description: "Make decisions in NullScript with incase, orelse, switchon, and comparison words such as equals."
---

# Conditions

## Choose with incase

`incase` is `if`, and `orelse` is `else`:

```nullscript
func describe(age) {
  incase (age atleast 65) {
    return "senior";
  } orelse incase (age atleast 18) {
    return "adult";
  } orelse {
    return "minor";
  }
}
```

## Compare

| NullScript | JavaScript | True when |
| --- | --- | --- |
| `a equals b` | `a === b` | Same type and value |
| `a notequals b` | `a !== b` | Different type or value |
| `a above b` | `a > b` | `a` is greater |
| `a below b` | `a < b` | `a` is smaller |
| `a atleast b` | `a >= b` | `a` is greater or the same |
| `a atmost b` | `a <= b` | `a` is smaller or the same |

You can use the words, the symbols, or both. The output is identical.

## Combine

```nullscript
incase (user.isAdmin or user.isOwner and not user.isBanned) {
  openSettings();
}
```

`and` is evaluated before `or`, just like `&&` before `||`. Add parentheses when a reader could get it wrong.

## Check a type

```nullscript
incase (typename id equals "string") {
  find(id);
}

incase (error isinstance TypeError) {
  report(error);
}

incase ("email" within user) {
  send(user.email);
}
```

::: warning
`not` applies to the word right after it. Write `not (error isinstance TypeError)`, because `not error isinstance TypeError` flips `error` first and is never what you want. JavaScript has the same trap with `!`.
:::

## Choose between many values

```nullscript
switchon (day) {
  case "saturday":
  case "sunday":
    rest();
    breakout;
  bydefault:
    work();
}
```

`switchon` is `switch`, `bydefault` is `default`, and `breakout` is `break`. Without `breakout`, the next case runs too.

## Short forms

The ternary, optional chaining, and nullish operators are unchanged:

```nullscript
constant label = isOpen ? "Open" : "Closed";
constant city = user?.address?.city ?? "Unknown";
```
