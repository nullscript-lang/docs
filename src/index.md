---
layout: home
title: "NullScript - JavaScript's closest cousin"
titleTemplate: false

hero:
  text: "JavaScript’s closest cousin"
  tagline: "NullScript is a parody language you can already read. Its keywords look like the ones they replace, and it compiles to plain JavaScript."
  actions:
    - theme: brand
      text: Get started
      link: /guide/introduction
    - theme: alt
      text: Open the playground
      link: /playground

features:
  - title: You already know the words
    details: const is constant, async is asyncly, try is trythis. Built-in names such as Map and fetch do not change at all.
  - title: Ordinary JavaScript comes out
    details: Every .ns file becomes a readable .js file with the same line numbers. There is no runtime library.
  - title: Only keywords change
    details: Strings, comments, and property names are left alone, even when they contain a keyword.
  - title: Errors that teach
    details: Type const and the compiler answers with the line, the column, and the word to use instead.
  - title: Two-way conversion
    details: nsc convert rewrites JavaScript as NullScript, compiles it back, and stops if the two do not match.
  - title: Works with npm
    details: Import any package or Node.js module. NullScript and JavaScript files can share a project.
---

## Try it

```bash
curl -fsSL https://nullscript.js.org/install.sh | sh
nsc init my-app
cd my-app
nsc run src/main.ns
```

On Windows, see [Installation](./guide/installation.md). To look around without installing anything, open the [playground](./playground.md).

## Is it a joke?

The words are. The compiler is not. It reads code token by token, tracks scopes, writes source maps, and is tested against thousands of published JavaScript files.

Still, it is a parody language, so ask your team before you use it at work. If they say no, keep the compiled JavaScript and delete the rest.
