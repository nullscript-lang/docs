---
description: "Classes in NullScript: classdef, construct, thisone, inheritance, fields, getters, and setters."
---

# Classes

## Define a class

```nullscript
classdef Dog {
  construct(name) {
    thisone.name = name;
  }

  greet() {
    terminal.log(`${thisone.name} says woof`);
  }
}

constant rex = anew Dog("Rex");
rex.greet();
```

| NullScript | JavaScript |
| --- | --- |
| `classdef` | `class` |
| `construct` | `constructor` |
| `thisone` | `this` |
| `anew` | `new` |

Methods need no keyword. You may write `func greet()` if you prefer; the output is the same.

## Extend a class

```nullscript
classdef Puppy extending Dog {
  construct(name, age) {
    superior(name);
    thisone.age = age;
  }

  greet() {
    superior.greet();
    terminal.log("and chews your shoe");
  }
}
```

`superior(...)` calls the parent constructor and must come before you use `thisone`. `superior.greet()` calls the parent's method.

## Fields

```nullscript
classdef Counter {
  count = 0;
  #secret = 42;

  increase() {
    thisone.count++;
    return thisone.#secret;
  }
}
```

A name that starts with `#` is private to the class.

## Static members

`statically` puts something on the class instead of on each object:

```nullscript
classdef Id {
  statically next = 1;

  statically create() {
    return Id.next++;
  }
}

terminal.log(Id.create());
```

## Getters and setters

```nullscript
classdef Box {
  width = 2;

  getter area() {
    return thisone.width ** 2;
  }

  setter area(value) {
    thisone.width = Math.sqrt(value);
  }
}

constant box = anew Box();
box.area = 25;
terminal.log(box.width);
```

## Methods that wait

```nullscript
classdef Library {
  asyncly find(id) {
    constant response = awaiting fetch(`/books/${id}`);
    return response.json();
  }

  statically asyncly open() {
    return anew Library();
  }
}
```

## Custom errors

```nullscript
classdef NotFound extending Error {
  construct(id) {
    superior(`Nothing has the id ${id}`);
    thisone.name = "NotFound";
    thisone.id = id;
  }
}
```

[Errors](../language/errors.md) shows how to catch it.
