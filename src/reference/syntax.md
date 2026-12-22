# Syntax

Every construct in one place. For single words, see [Keywords](./keywords.md).

## Basic syntax

### File extension

NullScript files use the `.ns` extension:

```bash
# File naming
app.ns          # Main application file
utils.ns        # Utility functions
components.ns   # React components
```

### Comments

```javascript
// Single-line comment
/* Multi-line comment
   spanning multiple lines */

// NullScript also supports JavaScript-style comments
```

### Semicolons

Semicolons are optional but recommended:

```nullscript
run greet() {
  speak.say("Hello")  // No semicolon needed
  return "Hello"       // But recommended for clarity
}
```

## Keywords and operators

### Variable declarations

| JavaScript | NullScript | Description                                     |
| ---------- | ---------- | ----------------------------------------------- |
| `const`    | `fixed`    | Declare a constant (cannot be reassigned)       |
| `let`      | `let`      | Declare a mutable variable                      |
| `var`      | `var`      | Function-scoped variable (avoid in modern code) |

```nullscript
// Variable declarations
fixed MAX_RETRIES = 3;           // Constant
let currentAttempt = 0;          // Mutable
var legacyVariable = "old";      // Function-scoped (avoid)

// Object destructuring
fixed { name, age } = person;
fixed [first, second] = array;
```

### Function declarations

| JavaScript | NullScript | Description                       |
| ---------- | ---------- | --------------------------------- |
| `function` | `run`      | Declare a function                |
| `=>`       | `=>`       | Arrow function syntax (unchanged) |

```nullscript
// Function declarations
run greet(name) {
  return `Hello, ${name}!`;
}

// Arrow functions (unchanged)
fixed greetArrow = (name) => `Hello, ${name}!`;
fixed processData = (data) => {
  return data.map(item => item.name);
};
```

### Console methods

| JavaScript | NullScript | Description |
| --- | --- | --- |
| `console.log()` | `speak.say()` | Print a message |
| `console.info()` | `speak.whisper()` | Print info |
| `console.warn()` | `speak.yell()` | Print a warning |
| `console.error()` | `speak.scream()` | Print an error |
| `console.debug()` | `speak.peek()` | Print debug output |

```nullscript
// Console methods
speak.say("This is information");
speak.scream("This is an error!");
speak.yell("This is a warning");
speak.whisper("This is info");
speak.peek("This is debug info");
```

### Boolean values

| JavaScript | NullScript | Description         |
| ---------- | ---------- | ------------------- |
| `true`     | `yes`      | Boolean true value  |
| `false`    | `no`       | Boolean false value |

```nullscript
// Boolean values
fixed isActive = yes;
fixed isHidden = no;
fixed hasPermission = yes;
```

### Control flow keywords

| JavaScript | NullScript | Description |
| --- | --- | --- |
| `if` | `whatever` | Conditional statement |
| `else` | `otherwise` | Else clause |
| `else if` | `otherwise whatever` | Else if clause |
| `switch` | `switch` | Switch statement (unchanged) |
| `case` | `case` | Case in switch (unchanged) |
| `default` | `done` | Default case in switch |
| `for` | `since` | For loop |
| `while` | `when` | While loop |
| `do` | `do` | Do-while loop (unchanged) |
| `break` | `stop` | Leave a loop or switch |
| `continue` | `keepgoing` | Skip to the next iteration |

### Class keywords

| JavaScript | NullScript | Description |
| --- | --- | --- |
| `class` | `model` | Define a class |
| `new` | `fresh` | Create new instance |
| `this` | `self` | Reference to current instance |
| `constructor` | `__init__` | Class constructor |
| `extends` | `inherits` | Class inheritance |
| `super` | `parent` | Parent class |
| `static` | `forever` | Static method or field |
| `get` | `getter` | Getter |
| `set` | `setter` | Setter |

### Module keywords

| JavaScript | NullScript | Description                |
| ---------- | ---------- | -------------------------- |
| `import`   | `use`      | Import modules             |
| `export`   | `share`    | Export modules             |
| `from`     | `from`     | Import source (unchanged)  |
| `default`  | `default`  | Default export (unchanged) |

### Error handling

| JavaScript | NullScript | Description |
| --- | --- | --- |
| `try` | `test` | Try block |
| `catch` | `grab` | Catch block |
| `finally` | `atLast` | Finally block |
| `throw` | `trigger` | Throw error |

### Async/Await

| JavaScript | NullScript | Description    |
| ---------- | ---------- | -------------- |
| `async`    | `later`    | Async function |
| `await`    | `hold`     | Await promise  |

## Control flow

### Conditional statements

```nullscript
// Basic if-else
whatever (user.isLoggedIn) {
  speak.say("Welcome back!");
} otherwise {
  speak.say("Please log in");
}

// If-else if-else
whatever (user.role === 'admin') {
  speak.say("Admin access granted");
} otherwise whatever (user.role === 'moderator') {
  speak.say("Moderator access granted");
} otherwise {
  speak.say("User access granted");
}

// Ternary operator (unchanged)
fixed message = user.isLoggedIn ? "Welcome!" : "Please log in";
```

### Switch statements

```nullscript
switch (user.role) {
  case 'admin':
    speak.say("Full access granted");
    stop;
  case 'user':
    speak.say("Basic access granted");
    stop;
  done:
    speak.say("Guest access granted");
}
```

### Loops

```nullscript
since (let i = 0; i less 5; i++) {
  speak.say(`Count: ${i}`);
}

since (fixed item part items) {
  speak.say(item.name);
}

since (fixed key inside object) {
  speak.say(`${key}: ${object[key]}`);
}

when (condition) {
  stop;
}

do {
  keepgoing;
} when (condition);
```

## Functions

### Function declarations

```nullscript
// Basic function
run greet(name) {
  return `Hello, ${name}!`;
}

// Function with default parameters
run createUser(name, email, role = 'user') {
  return {
    name,
    email,
    role,
    createdAt: new Date()
  };
}

// Rest parameters
run sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

// Arrow functions (unchanged)
fixed multiply = (a, b) => a * b;
fixed processItems = (items) => items.map(item => item.name);
```

### Function types

```nullscript
// Regular function
run regularFunction() {
  return "Hello";
}

// Arrow function (unchanged)
fixed arrowFunction = () => "Hello";

// Generator function
run* generatorFunction() {
  pause 1;
  pause 2;
}

// Async function
later asyncFunction() {
  fixed result = hold fetch('/api/data');
  return hold result.json();
}
```

## Classes and objects

### Class definition

```nullscript
// Basic class
model User {
  __init__(name, email) {
    self.name = name;
    self.email = email;
    self.createdAt = new Date();
  }

  run getInfo() {
    return `${self.name} (${self.email})`;
  }

  run updateEmail(newEmail) {
    self.email = newEmail;
    self.updatedAt = new Date();
  }
}

// Class inheritance
model Admin extends User {
  __init__(name, email, permissions) {
    super(name, email);
    self.permissions = permissions;
  }

  run hasPermission(permission) {
    return self.permissions.includes(permission);
  }
}

// Using classes
fixed user = fresh User("Alice", "alice@example.com");
fixed admin = fresh Admin("Bob", "bob@example.com", ["read", "write", "delete"]);
```

### Object literals

```nullscript
// Object creation
fixed person = {
  name: "Alice",
  age: 30,
  isActive: yes,

  // Method shorthand
  greet() {
    return `Hello, I'm ${self.name}`;
  }
};

// Object destructuring
fixed { name, age } = person;
fixed { name: userName, age: userAge } = person;

// Object spread
fixed updatedPerson = { ...person, age: 31 };
```

## Modules

### Import statements

```nullscript
// Named imports
use { useState, useEffect } from 'react';
use { format, parseISO } from 'date-fns';

// Default imports
use React from 'react';
use express from 'express';

// Mixed imports
use React, { useState, useEffect } from 'react';

// Renamed imports
use { useState as useLocalState } from 'react';

// Namespace imports
use * as utils from './utils.ns';
```

### Export statements

```nullscript
// Named exports
run formatDate(date) {
  return date.toLocaleDateString();
}

run validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

share { formatDate, validateEmail };

// Default export
run App() {
  return <div>Hello World</div>;
}

share default App;

// Re-exporting
share { formatDate } from './dateUtils.ns';
share { default } from './MainComponent.ns';
```

## Advanced features

### Template literals

```nullscript
// Basic template literals (unchanged)
fixed name = "Alice";
fixed greeting = `Hello, ${name}!`;

// Multi-line strings
fixed multiLine = `
  This is a multi-line
  string in NullScript
  with ${name} as a variable
`;

// Tagged templates (unchanged)
run highlight(strings, ...values) {
  return strings.reduce((result, str, i) => {
    return result + str + (values[i] ? `<mark>${values[i]}</mark>` : '');
  }, '');
}
```

### Destructuring

```nullscript
// Array destructuring
fixed [first, second, ...rest] = [1, 2, 3, 4, 5];

// Object destructuring
fixed { name, age, ...otherProps } = person;

// Nested destructuring
fixed { address: { city, country } } = user;

// Default values
fixed { name = "Anonymous", age = 18 } = user;
```

### Spread and rest

```nullscript
// Array spread
fixed numbers = [1, 2, 3];
fixed moreNumbers = [...numbers, 4, 5];

// Object spread
fixed baseConfig = { timeout: 5000 };
fixed fullConfig = { ...baseConfig, retries: 3 };

// Rest parameters
run sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

// Rest destructuring
fixed [first, ...rest] = [1, 2, 3, 4, 5];
fixed { name, ...otherProps } = user;
```

### Optional chaining and nullish coalescing

```javascript
// Optional chaining (unchanged)
const userName = user?.profile?.name;
const userAge = user?.profile?.age ?? 18;

// Nullish coalescing (unchanged)
const displayName = user.name ?? "Anonymous";
const retryCount = config.retries ?? 3;
```

## JavaScript compatibility

### What works unchanged

```javascript
// All JavaScript syntax works
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map((n) => n * 2);
const sum = numbers.reduce((total, n) => total + n, 0);

// Modern JavaScript features
const { name, age } = person;
const [first, second] = array;
const newArray = [...oldArray, newItem];

// Async/await
async function fetchData() {
  try {
    const response = await fetch("/api/data");
    return await response.json();
  } catch (error) {
    console.error("Error:", error);
  }
}
```

## Testing syntax

### Jest testing

```nullscript
// Test file: user.test.ns
use { User } from './user.ns';

describe('User Class', () => {
  test('should create user with name and email', () => {
    fixed user = fresh User("Alice", "alice@example.com");

    expect(user.name).toBe("Alice");
    expect(user.email).toBe("alice@example.com");
    expect(user.createdAt).toBeInstanceOf(Date);
  });

  test('should update email', () => {
    fixed user = fresh User("Alice", "alice@example.com");
    user.updateEmail("alice.new@example.com");

    expect(user.email).toBe("alice.new@example.com");
    expect(user.updatedAt).toBeInstanceOf(Date);
  });
});
```

## Common pitfalls

### Keyword conflicts

```javascript
// Don't use reserved keywords as variable names
let run = "function"; // 'run' is a keyword
let whatever = "if"; // 'whatever' is a keyword

// Use descriptive names instead
let functionName = "function";
let conditionType = "if";
```

### Module import/export consistency

```nullscript
use { useState, useEffect } from 'react';
```

### Boolean value usage

```nullscript
let isActive = yes;
let isHidden = no;
```

## Quick reference card

### Essential keywords

See the [Keywords Reference](./keywords.md) for the full list, or run `nsc keywords`.

### Common patterns

```nullscript
run functionName(param) {
  return param;
}

whatever (condition) {
  first();
} otherwise {
  second();
}

since (let i = 0; i less n; i++) {
  third(i);
}

model ClassName {
  run __init__() {
    self.ready = yes;
  }
}

share { functionName };
```
