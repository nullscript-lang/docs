---
description: "How to guess a NullScript keyword from its JavaScript word, and when a word is a keyword at all."
---

# How keywords work

One rule covers almost everything: **a NullScript keyword contains the JavaScript word, or its beginning.** When you see an unfamiliar word, look for the JavaScript word inside it.

| You see | You find | It means |
| --- | --- | --- |
| `constant` | **const**ant | `const` |
| `asyncly` | **async**ly | `async` |
| `foreach` | **for**each | `for` |
| `func` | **func**tion | `function` |
| `anew` | a**new** | `new` |

## The exceptions

- `incase` is `if`. Think "in case it rains".
- `terminal` is `console`.
- Symbols become words you would say aloud: `===` is `equals`, `>` is `above`, `>=` is `atleast`.

## Words that stay the same

`let`, `var`, `return`, `case`, `do`, `null`, and `undefined` are identical in both languages. So is every built-in name, such as `Array` or `setTimeout`.

## Position matters

A word is only a keyword where a keyword can stand. Everywhere else it is ordinary text:

```nullscript
constant ticket = { equals: 1, func: "waiter" };

terminal.log("in case you equals me", ticket.equals);
```

The property names and the string are not translated.

## Two groups of keywords

**Reserved keywords** can never be the name of a variable or function. Examples are `constant`, `incase`, `truthy`, and `anew`.

**Contextual keywords** are only keywords in one position, so you can also use them as names. They are common words in real code: `func`, `equals`, `above`, `below`, `within`, `construct`, `getter`, and a few more.

```nullscript
func debounce(func, wait) {
  let timer;
  return () => {
    clearTimeout(timer);
    timer = setTimeout(func, wait);
  };
}
```

Here the first `func` declares a function and the second is a parameter name.

The [keyword reference](../reference/keywords.md#reserved-and-contextual-words) lists both groups.

## JavaScript keywords are errors

A `.ns` file uses NullScript keywords only. If you write `const`, the compiler tells you to use `constant`. Symbols such as `===` and `&&` are allowed, because they are not words.

## What the compiler does

`nsc` splits your file into words, strings, and symbols, decides what each one is from its position, and replaces the keywords. Every line stays on the same line, so errors and stack traces match your source.

Then it reads the result as JavaScript and looks for [mistakes](../reference/errors.md), such as a changed `constant` or a misspelled name. It does not run your code.
