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

### Basic function

```nullscript
run add(a, b) {
  return a + b;
}

fixed result = add(5, 3);
speak.say(`Result: ${result}`);
```

### Control flow

```nullscript
run checkNumber(num) {
  whatever (num > 0) {
    speak.say("Positive number");
  } otherwise whatever (num < 0) {
    speak.say("Negative number");
  } otherwise {
    speak.say("Zero");
  }
}

checkNumber(42);
```

### Classes

```nullscript
model Calculator {
  __init__() {
    self.result = 0;
  }

  run add(value) {
    self.result += value;
    return self;
  }

  run getResult() {
    return self.result;
  }
}

fixed calc = fresh Calculator();
calc.add(10).add(5);
speak.say(`Total: ${calc.getResult()}`);
```

### Error handling

```nullscript
run safeDivide(a, b) {
  test {
    whatever (b === 0) {
      trigger fresh fail("Division by zero!");
    }
    return a / b;
  } grab (error) {
    speak.scream(`Error: ${error.message}`);
    return null;
  }
}

fixed result = safeDivide(10, 2);
speak.say(`Result: ${result}`);
```

### Arrays and loops

```nullscript
fixed fruits = ["apple", "banana", "cherry"];

since (fixed fruit part fruits) {
  speak.say(`I love ${fruit}!`);
}

fixed numbers = [1, 2, 3, 4, 5];
fixed doubled = numbers.map(n => n * 2);
speak.say(`Doubled: ${doubled}`);
```
