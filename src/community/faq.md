# Questions

## Is NullScript a real language?

It is a parody of JavaScript with a real compiler. Programs written in it run anywhere JavaScript runs.

## Is it slower than JavaScript?

No. The output is the JavaScript you would have written, with no library added.

## Can I mix it with JavaScript?

Yes, file by file. Keep some files as `.js` and some as `.ns`, and import the compiled output. Inside a `.ns` file, use the NullScript keywords. See [JavaScript compatibility](../guide/javascript-compatibility.md).

## Can I use npm packages?

Yes, all of them:

```nullscript
use express from "express";

fixed app = express();
```

## Which words can I not use as names?

Reserved keywords such as `model`, `kind`, and `more`. They are still fine as property names. The [full list](../reference/keywords.md#reserved-keywords) is short, and the compiler tells you when you hit one.

## Does it support TypeScript?

No. Type annotations and interfaces are errors in `.ns` files.

## Does it work with Vite, Webpack, or Rollup?

Run `nsc build` first and point the bundler at the output folder. There are no official plugins.

::: warning
Packages on npm that claim to be NullScript plugins or loaders are not made by the NullScript team.
:::

## Can I use Jest, vitest, or mocha?

Yes. Build your tests and run the compiled files. A call like `test("name", () => {})` is an ordinary function call, because `test` is a keyword only before `{`:

```nullscript
test("reports the problem", () => {
  test {
    explode();
  } grab (error) {
    expect(error.message).toBe("Too hot");
  }
});
```

## How do I find a bug in my program?

- `nsc run` shows errors at the line in your `.ns` file
- `nsc debug app.ns --breakpoint 15` pauses at a line
- `nsc build --source-map` lets browser tools show your source

## Where can I ask something else?

In [GitHub Discussions](https://github.com/nullscript-lang/nullscript/discussions) or on [Discord](https://discord.gg/W33KGnsF). Report bugs as [issues](https://github.com/nullscript-lang/nullscript/issues).
