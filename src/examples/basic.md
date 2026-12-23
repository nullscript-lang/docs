---
description: "Short NullScript programs you can open in the playground with one click."
runnable: true
---

# Basic examples

Short programs. **Try it** opens one in the [playground](../playground.md).

## Hello world

```nullscript
terminal.log("Hello, world");
```

## Simple function

```nullscript
func greet(name) {
  return `Hello, ${name}`;
}

constant message = greet("Ada");
terminal.log(message);
```

## Variables and data types

```nullscript
// Constants
constant name = "Alice";
constant age = 25;
constant isActive = truthy;

// Variables
let counter = 0;
let items = [];

// Output
terminal.log(`Name: ${name}, Age: ${age}`);
terminal.log(`Active: ${isActive}`);
```

## Control flow

```nullscript
func checkAge(age) {
  incase (age atleast 18) {
    terminal.log("You are an adult");
  } orelse incase (age atleast 13) {
    terminal.log("You are a teenager");
  } orelse {
    terminal.log("You are a child");
  }
}

checkAge(20);
```

## Loops

```nullscript
// For loop
foreach (let i = 0; i below 5; i++) {
  terminal.log(`Count: ${i}`);
}

// For...of loop
constant fruits = ["apple", "banana", "orange"];
foreach (constant fruit outof fruits) {
  terminal.log(`Fruit: ${fruit}`);
}
```

## Error handling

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
  } finallydo {
    terminal.log("Division operation completed");
  }
}

constant result = safeDivide(10, 2);
terminal.log(`Result: ${result}`);
```

## Classes

```nullscript
classdef Person {
  construct(name, age) {
    thisone.name = name;
    thisone.age = age;
  }

  greet() {
    return `Hi, I'm ${thisone.name} and I'm ${thisone.age} years old.`;
  }
}

constant person = anew Person("Alice", 25);
terminal.log(person.greet());
```

## Async functions

```nullscript
asyncly func fetchData(url) {
  let response = awaiting fetch(url);
  return awaiting response.json();
}

asyncly func main() {
  trythis {
    let data = awaiting fetchData("https://api.github.com/repos/nullscript-lang/nullscript");
    terminal.log(`${data.name}: ${data.description}`);
  } catchit (error) {
    terminal.error(`Failed to fetch: ${error.message}`);
  }
}

awaiting main();
```
