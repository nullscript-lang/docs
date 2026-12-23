---
description: "Search every NullScript keyword, the JavaScript word it stands for, and a way to remember it."
---

# Keywords

Every NullScript word and the JavaScript word it stands for.

<KeywordFinder />

## By topic

### Control flow

| NullScript | JavaScript | Meaning | Remember it as |
| --- | --- | --- | --- |
| `incase` | `if` | Run a block when a condition is true | In case it rains, take a coat |
| `orelse` | `else` | Run a block when the condition was false | else, with an or in front |
| `foreach` | `for` | Repeat with a counter or over a collection | Starts with for |
| `whilst` | `while` | Repeat as long as a condition is true | British for while |
| `do` | `do` | Start a loop that runs at least once | Unchanged |
| `switchon` | `switch` | Choose a branch by value | Switch on a value |
| `case` | `case` | One branch of a switchon | Unchanged |
| `bydefault` | `default` | The branch used when no case matches | By default |
| `breakout` | `break` | Leave a loop or switchon | Break out |
| `continueon` | `continue` | Skip to the next round of a loop | Continue on |
| `return` | `return` | Give a value back from a function | Unchanged |

### Variables

| NullScript | JavaScript | Meaning | Remember it as |
| --- | --- | --- | --- |
| `let` | `let` | Declare a variable that can change | Unchanged |
| `constant` | `const` | Declare a variable that cannot be reassigned | const, spelled out |
| `var` | `var` | Declare a function-scoped variable | Unchanged |

### Functions

| NullScript | JavaScript | Meaning | Remember it as |
| --- | --- | --- | --- |
| `func` | `function` | Declare a function | function, shortened |

### Operators

| NullScript | JavaScript | Meaning | Remember it as |
| --- | --- | --- | --- |
| `and` | `&&` | True when both sides are true | Read && aloud |
| `or` | `\|\|` | True when either side is true | Read \|\| aloud |
| `not` | `!` | Flip true and false | Read ! aloud |
| `equals` | `===` | Same type and value | Read === aloud |
| `notequals` | `!==` | Different type or value | not and equals |
| `above` | `>` | Greater than | 18 is above 17 |
| `below` | `<` | Less than | 17 is below 18 |
| `atleast` | `>=` | Greater than or equal to | At least 18 |
| `atmost` | `<=` | Less than or equal to | At most 5 |
| `typename` | `typeof` | The type of a value, as text | Starts with type |
| `isinstance` | `instanceof` | Check what class made an object | Contains instance |
| `within` | `in` | Check that an object has a property, or loop over keys | Contains in |
| `outof` | `of` | Take each value from a collection | One out of many |

### Output

| NullScript | JavaScript | Meaning | Remember it as |
| --- | --- | --- | --- |
| `terminal` | `console` | Print output while a program runs | Another name for a console |

### Values

| NullScript | JavaScript | Meaning | Remember it as |
| --- | --- | --- | --- |
| `truthy` | `true` | The value true | Starts with tru |
| `falsy` | `false` | The value false | Starts with fals |
| `null` | `null` | No value, on purpose | Unchanged |
| `undefined` | `undefined` | No value has been set | Unchanged |

### Modules

| NullScript | JavaScript | Meaning | Remember it as |
| --- | --- | --- | --- |
| `importing` | `import` | Use something from another file or package | import with -ing |
| `exporting` | `export` | Let other files use something | export with -ing |

### Errors

| NullScript | JavaScript | Meaning | Remember it as |
| --- | --- | --- | --- |
| `trythis` | `try` | Run code that may fail | Try this |
| `catchit` | `catch` | Handle an error from trythis | Catch it |
| `finallydo` | `finally` | Run code whether or not there was an error | Finally, do this |
| `throwout` | `throw` | Raise an error | Throw out an error |

### Classes and objects

| NullScript | JavaScript | Meaning | Remember it as |
| --- | --- | --- | --- |
| `classdef` | `class` | Define a class | Class definition |
| `extending` | `extends` | Base a class on another class | extends with -ing |
| `anew` | `new` | Create an object from a class | a + new |
| `thisone` | `this` | The current object | This one |
| `superior` | `super` | The parent class | Starts with super |
| `statically` | `static` | Belongs to the class, not to each object | static with -ally |
| `deleting` | `delete` | Remove a property from an object | delete with -ing |
| `construct` | `constructor` | Set up a new object | constructor, shortened |
| `getter` | `get` | A property computed when it is read | get with -ter |
| `setter` | `set` | Code that runs when a property is assigned | set with -ter |

### Async

| NullScript | JavaScript | Meaning | Remember it as |
| --- | --- | --- | --- |
| `asyncly` | `async` | Mark a function that can wait | async with -ly |
| `awaiting` | `await` | Wait for a promise to finish | await with -ing |

### Rarely needed

| NullScript | JavaScript | Meaning | Remember it as |
| --- | --- | --- | --- |
| `yielding` | `yield` | Hand out one value from a generator | yield with -ing |
| `voiding` | `void` | Evaluate an expression and discard its value | void with -ing |
| `debugnow` | `debugger` | Pause here when a debugger is attached | Debug now |
| `withscope` | `with` | Look up names in an object first. Not allowed in modules | with a scope |

## Reserved and contextual words

**Reserved words** cannot name a variable, function, parameter, class, or import:

`incase`, `orelse`, `foreach`, `whilst`, `do`, `switchon`, `case`, `bydefault`, `breakout`, `continueon`, `return`, `let`, `constant`, `var`, `trythis`, `catchit`, `finallydo`, `throwout`, `classdef`, `extending`, `anew`, `thisone`, `superior`, `statically`, `deleting`, `asyncly`, `awaiting`, `importing`, `exporting`, `truthy`, `falsy`, `null`, `and`, `or`, `not`, `yielding`, `voiding`, `debugnow`, `withscope`

**Contextual words** are keywords in one position and ordinary names everywhere else:

`func`, `construct`, `getter`, `setter`, `equals`, `notequals`, `above`, `below`, `atleast`, `atmost`, `typename`, `isinstance`, `within`, `outof`

Both groups are always allowed as property names, as in `ticket.constant`.

`terminal` is a normal name. If you declare your own `terminal`, it means your variable.

## Names that never change

Everything that comes with JavaScript keeps its name, such as `Array`, `Object`, `String`, `Number`, `Map`, `Set`, `Date`, `Math`, `JSON`, `RegExp`, `Error`, `Promise`, `Symbol`, `Intl`, `parseInt`, `setTimeout`, `setInterval`, `fetch`, `require`, `document`, and `process`.

## In the terminal

```bash
nsc keywords
nsc keywords --category "Control Flow"
nsc keywords --format json
```
