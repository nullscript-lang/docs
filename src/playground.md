---
description: "Write NullScript in your browser, see the JavaScript it becomes, and run it. Nothing to install."
runnable: true
aside: false
---

<script setup>
import Playground from '../.vitepress/components/playground.vue'
</script>

# Playground

Write NullScript and see the JavaScript it becomes. This page runs the same compiler as the `nsc` command.

<ClientOnly>
  <Playground />
</ClientOnly>

Your code stays in your browser. Programs stop after 10 seconds, and Node.js modules are not available here.

## Try these

**Try it** puts a sample in the editor above.

### Basic function

```nullscript
func add(a, b) {
  return a + b;
}

constant result = add(5, 3);
terminal.log(`Result: ${result}`);
```

### Control flow

```nullscript
func checkNumber(num) {
  incase (num above 0) {
    terminal.log("Positive number");
  } orelse incase (num below 0) {
    terminal.log("Negative number");
  } orelse {
    terminal.log("Zero");
  }
}

checkNumber(42);
```

### Classes

```nullscript
classdef Calculator {
  construct() {
    thisone.result = 0;
  }

  add(value) {
    thisone.result += value;
    return thisone;
  }

  getResult() {
    return thisone.result;
  }
}

constant calc = anew Calculator();
calc.add(10).add(5);
terminal.log(`Total: ${calc.getResult()}`);
```

### Error handling

```nullscript
func safeDivide(a, b) {
  trythis {
    incase (b equals 0) {
      throwout anew Error("Cannot divide by zero");
    }
    return a / b;
  } catchit (error) {
    terminal.error(`Error: ${error.message}`);
    return null;
  }
}

constant result = safeDivide(10, 2);
terminal.log(`Result: ${result}`);
```

### Arrays and loops

```nullscript
constant fruits = ["apple", "banana", "cherry"];

foreach (constant fruit outof fruits) {
  terminal.log(`I love ${fruit}`);
}

constant numbers = [1, 2, 3, 4, 5];
constant doubled = numbers.map(n => n * 2);
terminal.log(`Doubled: ${doubled}`);
```
