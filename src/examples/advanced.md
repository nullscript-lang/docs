---
description: "Longer NullScript programs: currying, factories, retries, queues, plugins, and memoization."
---

# Advanced examples

Longer programs that combine classes, modules, and async code.

## Functions

### Higher-order functions

```nullscript
// Function that returns a function
func createMultiplier(factor) {
  return (value) => value * factor;
}

constant double = createMultiplier(2);
constant triple = createMultiplier(3);

terminal.log(double(5)); // 10
terminal.log(triple(5)); // 15
```

### Currying

```nullscript
func curry(fn) {
  return func curried(...args) {
    incase (args.length atleast fn.length) {
      return fn.apply(thisone, args);
    } orelse {
      return func(...moreArgs) {
        return curried.apply(thisone, args.concat(moreArgs));
      };
    }
  };
}

// Example usage
func add(a, b, c) {
  return a + b + c;
}

constant curriedAdd = curry(add);
constant addFive = curriedAdd(5);
constant addFiveAndThree = addFive(3);

terminal.log(addFiveAndThree(2)); // 10
```

## Classes

### Singleton pattern

```nullscript
classdef DatabaseConnection {
  construct() {
    incase (DatabaseConnection.instance) {
      return DatabaseConnection.instance;
    }
    thisone.connection = null;
    DatabaseConnection.instance = thisone;
  }

  connect() {
    incase (not thisone.connection) {
      thisone.connection = anew Connection();
      terminal.log("Database connected");
    }
    return thisone.connection;
  }

  disconnect() {
    incase (thisone.connection) {
      thisone.connection.close();
      thisone.connection = null;
      terminal.log("Database disconnected");
    }
  }
}

// Usage
constant db1 = anew DatabaseConnection();
constant db2 = anew DatabaseConnection();
terminal.log(db1 equals db2); // true
```

### Factory pattern

```nullscript
classdef VehicleFactory {
  createVehicle(type, config) {
    incase (type equals "car") {
      return anew Car(config);
    } orelse incase (type equals "motorcycle") {
      return anew Motorcycle(config);
    } orelse incase (type equals "truck") {
      return anew Truck(config);
    } orelse {
      throwout anew Error(`Unknown vehicle type: ${type}`);
    }
  }
}

classdef Car {
  construct(config) {
    thisone.brand = config.brand;
    thisone.model = config.model;
    thisone.engine = "V6";
  }

  start() {
    terminal.log(`${thisone.brand} ${thisone.model} starts`);
  }
}

classdef Motorcycle {
  construct(config) {
    thisone.brand = config.brand;
    thisone.model = config.model;
    thisone.engine = "V-Twin";
  }

  start() {
    terminal.log(`${thisone.brand} ${thisone.model} revs up`);
  }
}

// Usage
constant factory = anew VehicleFactory();
constant car = factory.createVehicle("car", { brand: "Toyota", model: "Camry" });
constant bike = factory.createVehicle("motorcycle", { brand: "Harley", model: "Sportster" });

car.start();
bike.start();
```

## Errors

### Custom error classes

```nullscript
classdef ValidationError extending Error {
  construct(field, message) {
    superior(`Validation failed for ${field}: ${message}`);
    thisone.field = field;
    thisone.message = message;
  }
}

classdef NetworkError extending Error {
  construct(url, status) {
    superior(`Network request failed for ${url} with status ${status}`);
    thisone.url = url;
    thisone.status = status;
  }
}

func validateUser(user) {
  incase (not user.name or user.name.length below 2) {
    throwout anew ValidationError("name", "Name must be at least 2 characters");
  }

  incase (not user.email or not user.email.includes("@")) {
    throwout anew ValidationError("email", "Valid email is required");
  }

  incase (not user.age or user.age below 18) {
    throwout anew ValidationError("age", "User must be at least 18 years old");
  }
}

func processUser(userData) {
  trythis {
    validateUser(userData);
    terminal.log("User validated successfully");
    return { success: truthy, user: userData };
  } catchit (error) {
    incase (error isinstance ValidationError) {
      terminal.error(`Validation Error: ${error.message}`);
      return { success: falsy, error: error.message, field: error.field };
    } orelse {
      terminal.error(`Unexpected error: ${error.message}`);
      return { success: falsy, error: "Internal server error" };
    }
  }
}
```

## Async code

### Promise utilities

```nullscript
func delay(ms) {
  return anew Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

func retry(fn, maxAttempts = 3, delayMs = 1000) {
  return asyncly func retried(...args) {
    let lastError;

    foreach (let attempt = 1; attempt atmost maxAttempts; attempt++) {
      trythis {
        return awaiting fn.apply(thisone, args);
      } catchit (error) {
        lastError = error;
        terminal.log(`Attempt ${attempt} failed: ${error.message}`);

        incase (attempt below maxAttempts) {
          terminal.log(`Retrying in ${delayMs}ms...`);
          awaiting delay(delayMs);
        }
      }
    }

    throwout lastError;
  };
}

// Usage
asyncly func unreliableApiCall() {
  let random = Math.random();
  incase (random below 0.7) {
    throwout anew Error("API temporarily unavailable");
  }
  return "API response";
}

constant reliableApiCall = retry(unreliableApiCall, 5, 2000);

asyncly func testRetry() {
  trythis {
    let result = awaiting reliableApiCall();
    terminal.log(`Success: ${result}`);
  } catchit (error) {
    terminal.error(`All attempts failed: ${error.message}`);
  }
}

testRetry();
```

### Async queue

```nullscript
func delay(ms) {
  return anew Promise((resolve) => setTimeout(resolve, ms));
}

classdef AsyncQueue {
  construct() {
    thisone.queue = [];
    thisone.processing = falsy;
  }

  add(task) {
    return anew Promise((resolve, reject) => {
      thisone.queue.push({ task, resolve, reject });
      thisone.process();
    });
  }

  asyncly process() {
    incase (thisone.processing or thisone.queue.length equals 0) {
      return;
    }

    thisone.processing = truthy;

    whilst (thisone.queue.length above 0) {
      let { task, resolve, reject } = thisone.queue.shift();

      trythis {
        let result = awaiting task();
        resolve(result);
      } catchit (error) {
        reject(error);
      }

      // Small delay between tasks
      awaiting delay(100);
    }

    thisone.processing = falsy;
  }
}

// Usage
constant queue = anew AsyncQueue();

asyncly func simulateTask(id, duration) {
  terminal.log(`Starting task ${id}`);
  awaiting delay(duration);
  terminal.log(`Completed task ${id}`);
  return `Result from task ${id}`;
}

asyncly func testQueue() {
  let promises = [
    queue.add(() => simulateTask(1, 1000)),
    queue.add(() => simulateTask(2, 500)),
    queue.add(() => simulateTask(3, 1500))
  ];

  let results = awaiting Promise.all(promises);
  terminal.log("All tasks completed:", results);
}

testQueue();
```

## Data structures

### Custom map implementation

```nullscript
classdef CustomMap {
  construct() {
    thisone.data = {};
    thisone.size = 0;
  }

  set(key, value) {
    incase (not thisone.has(key)) {
      thisone.size++;
    }
    thisone.data[key] = value;
    return thisone;
  }

  get(key) {
    return thisone.data[key];
  }

  has(key) {
    return thisone.data.hasOwnProperty(key);
  }

  delete(key) {
    incase (thisone.has(key)) {
      deleting thisone.data[key];
      thisone.size--;
      return truthy;
    }
    return falsy;
  }

  clear() {
    thisone.data = {};
    thisone.size = 0;
  }

  keys() {
    return Object.keys(thisone.data);
  }

  values() {
    return Object.values(thisone.data);
  }

  entries() {
    return Object.entries(thisone.data);
  }

  forEach(callback) {
    foreach (constant [key, value] outof thisone.entries()) {
      callback(value, key, thisone);
    }
  }
}

// Usage
constant userMap = anew CustomMap();
userMap.set("alice", { name: "Alice", age: 25 });
userMap.set("bob", { name: "Bob", age: 30 });

userMap.forEach((user, key) => {
  terminal.log(`${key}: ${user.name} (${user.age})`);
});
```

## Modules

### Plugin system

```nullscript
// plugin-manager.ns
classdef PluginManager {
  construct() {
    thisone.plugins = anew Map();
    thisone.hooks = anew Map();
  }

  register(name, plugin) {
    thisone.plugins.set(name, plugin);
    terminal.log(`Plugin '${name}' registered`);
  }

  addHook(hookName, callback) {
    incase (not thisone.hooks.has(hookName)) {
      thisone.hooks.set(hookName, []);
    }
    thisone.hooks.get(hookName).push(callback);
  }

  asyncly executeHook(hookName, data) {
    incase (thisone.hooks.has(hookName)) {
      let callbacks = thisone.hooks.get(hookName);
      foreach (constant callback outof callbacks) {
        data = awaiting callback(data);
      }
    }
    return data;
  }

  getPlugin(name) {
    return thisone.plugins.get(name);
  }
}

// Usage example
constant pluginManager = anew PluginManager();

// Register a logging plugin
pluginManager.register("logger", {
  log(message) {
    terminal.log(`[LOG] ${anew Date().toISOString()}: ${message}`);
  }
});

// Add hooks
pluginManager.addHook("beforeRequest", asyncly (data) => {
  terminal.log("Before request hook executed");
  return { ...data, timestamp: Date.now() };
});

pluginManager.addHook("afterResponse", asyncly (data) => {
  terminal.log("After response hook executed");
  return { ...data, processed: truthy };
});

// Execute hooks
asyncly func processRequest(requestData) {
  let enhancedData = awaiting pluginManager.executeHook("beforeRequest", requestData);
  // ... process request
  let responseData = { status: "success", data: enhancedData };
  return awaiting pluginManager.executeHook("afterResponse", responseData);
}
```

## Performance

### Memoization

```nullscript
func memoize(fn) {
  let cache = anew Map();

  return func memoized(...args) {
    let key = JSON.stringify(args);

    incase (cache.has(key)) {
      return cache.get(key);
    }

    let result = fn.apply(thisone, args);
    cache.set(key, result);
    return result;
  };
}

// Example: Expensive calculation
func fibonacci(n) {
  incase (n atmost 1) {
    return n;
  }
  return fibonacci(n - 1) + fibonacci(n - 2);
}

constant memoizedFibonacci = memoize(fibonacci);

// First call is slow
let start = Date.now();
terminal.log(memoizedFibonacci(40));
terminal.log(`Time: ${Date.now() - start}ms`);

// Second call is instant
start = Date.now();
terminal.log(memoizedFibonacci(40));
terminal.log(`Time: ${Date.now() - start}ms`);
```

### Debouncing

```nullscript
func debounce(fn, delay) {
  let timeoutId;

  return func debounced(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn.apply(thisone, args);
    }, delay);
  };
}

// Example: Search input
constant debouncedSearch = debounce((query) => {
  terminal.log(`Searching for: ${query}`);
  // Perform actual search
}, 300);

// Simulate rapid input
debouncedSearch("a");
debouncedSearch("ab");
debouncedSearch("abc");
// Only "abc" will trigger the search
```
