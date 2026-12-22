---
layout: home
title: "NullScript - JavaScript, but it says whatever"
titleTemplate: false

hero:
  name: "NullScript"
  text: "JavaScript, but it says whatever"
  tagline: "NullScript replaces JavaScript's keywords with plain, slightly rude English. You write whatever, it compiles to if."
  actions:
    - theme: brand
      text: Get started
      link: /guide/introduction
    - theme: alt
      text: Open the playground
      link: /playground

features:
  - title: Ordinary JavaScript comes out
    details: Every .ns file becomes a readable .js file with the same line numbers. There is no runtime library.
  - title: Only keywords change
    details: Strings, comments, and property names are left alone. The word whatever in a message stays whatever.
  - title: Errors point at your code
    details: The compiler lists every mistake with its file, line, and column, and suggests the right keyword.
  - title: Brings your JavaScript along
    details: nsc convert rewrites an existing file, compiles it back, and stops if the two do not match.
  - title: Works with npm
    details: Import any package or Node.js module. NullScript and JavaScript files can share a project.
  - title: Support in VS Code
    details: The extension adds syntax highlighting, completion, and an explanation for every keyword on hover.
---

## Quick examples

::: code-group

```nullscript [Conditions]
run describe(age) {
  whatever (age moreeq 18) {
    return "adult";
  } otherwise {
    return "minor";
  }
}

speak.say(describe(21));
```

```nullscript [Async]
run later loadUser(id) {
  test {
    fixed response = hold pull(`/api/users/${id}`);
    return hold response.json();
  } grab (error) {
    speak.scream(error.message);
    return null;
  }
}
```

```nullscript [Classes]
model Dog inherits Animal {
  run __init__(name) {
    parent(name);
    self.isGood = yes;
  }

  run greet() {
    speak.say(`${self.name} wags`);
  }
}

fresh Dog("Rex").greet();
```

```bash [Command line]
npm install -g nullscript
nsc run hello.ns
nsc build src/
```

:::

## Is it a joke?

The words are. The compiler is not. NullScript is a parody language, so ask your team before you put `whatever` in a shared codebase. If they say no, keep the compiled JavaScript and delete the rest.
