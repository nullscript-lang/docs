---
description: "Move NullScript 2 files to the version 3 keywords with nsc upgrade, with a table of old and new words."
---

# Upgrade from version 2

Version 3 replaces the keywords. The old ones, such as `run`, `whatever`, and `speak.say`, were hard to connect to JavaScript. The new ones look like the words they stand for.

## Upgrade your files

Commit your work first, then list the files that need a change:

```bash
nsc upgrade src/ --check
```

Rewrite them:

```bash
nsc upgrade src/
```

The command changes files in place and leaves comments, strings, and formatting alone. If any file has a problem, it reports it and changes nothing.

## Before and after

```javascript
run later load(id) {
  whatever (id isnt null) {
    fixed user = hold pull(`/users/${id}`);
    speak.say(user);
  }
}
```

```nullscript
asyncly func load(id) {
  incase (id notequals null) {
    constant user = awaiting fetch(`/users/${id}`);
    terminal.log(user);
  }
}
```

## Old and new words

| Version 2 | Version 3 | JavaScript |
| --- | --- | --- |
| `run` | `func` | `function` |
| `fixed` | `constant` | `const` |
| `whatever`, `otherwise` | `incase`, `orelse` | `if`, `else` |
| `since`, `when` | `foreach`, `whilst` | `for`, `while` |
| `done`, `stop`, `keepgoing` | `bydefault`, `breakout`, `continueon` | `default`, `break`, `continue` |
| `test`, `grab`, `atLast` | `trythis`, `catchit`, `finallydo` | `try`, `catch`, `finally` |
| `trigger` | `throwout` | `throw` |
| `model`, `inherits` | `classdef`, `extending` | `class`, `extends` |
| `__init__`, `fresh` | `construct`, `anew` | `constructor`, `new` |
| `self`, `parent` | `thisone`, `superior` | `this`, `super` |
| `forever` | `statically` | `static` |
| `later`, `hold` | `asyncly`, `awaiting` | `async`, `await` |
| `use`, `share` | `importing`, `exporting` | `import`, `export` |
| `yes`, `no` | `truthy`, `falsy` | `true`, `false` |
| `is`, `isnt` | `equals`, `notequals` | `===`, `!==` |
| `more`, `less` | `above`, `below` | `>`, `<` |
| `moreeq`, `lesseq` | `atleast`, `atmost` | `>=`, `<=` |
| `what`, `kind` | `typename`, `isinstance` | `typeof`, `instanceof` |
| `inside`, `part` | `within`, `outof` | `in`, `of` |
| `speak.say`, `speak.scream` | `terminal.log`, `terminal.error` | `console.log`, `console.error` |

## Built-in names

Version 2 also renamed built-in objects and functions. Version 3 uses their JavaScript names, so `list` is `Array` again, `clock` is `Date`, `maths` is `Math`, and `delay` is `setTimeout`. The upgrade command changes these too.

## Other changes

- JavaScript keywords are now errors everywhere in a `.ns` file, not only at the start of a line.
- A misspelled or outdated keyword is an error with a suggestion.
