---
description: "Every nsc command and option: build, check, run, test, convert, upgrade, debug, and more."
---

# Command line

The `nsc` command builds, runs, converts, and inspects NullScript code. Run `nsc <command> --help` for every option.

## Every command

| Command | What it does |
| --- | --- |
| `nsc build` | Compile files to JavaScript |
| `nsc check` | Find mistakes without writing files |
| `nsc run` | Run a file |
| `nsc test` | Run the tests |
| `nsc dev` | Rebuild on every change |
| `nsc convert` | Turn JavaScript into NullScript |
| `nsc upgrade` | Update files written for version 2 |
| `nsc init` | Create a project |
| `nsc config` | Create or check `nsconfig.json` |
| `nsc debug` | Debug or profile a file |
| `nsc analyze` | Write a build report |
| `nsc analyze-clean` | Remove build reports |
| `nsc analytics` | Show project statistics |
| `nsc info` | Show file details |
| `nsc keywords` | List every keyword |
| `nsc complete` | Print completions for an editor |
| `nsc system` | Show versions |

## Build and run

### `nsc build`

```bash
nsc build                          # Build the project described by nsconfig.json
nsc build src/                     # Build a directory
nsc build hello.ns                 # Build one file
nsc build src/ --outDir build      # Choose the output directory
nsc build src/ --source-map        # Write .js.map files too
```

- The directory structure is preserved.
- `node_modules`, `.git`, and everything in `exclude` is skipped.
- If any file has an error, every problem is listed and nothing is written. Warnings are listed too, but do not stop the build.

```
❌ You cannot change 'limit', because it is a constant.
   src/main.ns:3:1 (constant-changed)
   3 │ limit = 4;
     │ ^^^^^
   Try: If it should change, declare it with 'let' on line 1.
```

### `nsc check`

```bash
nsc check                          # Check the project described by nsconfig.json
nsc check src/                     # Check a directory
nsc check src/ --strict            # Fail on warnings too
nsc check src/ --format json       # For scripts and editors
```

It finds the same problems as `nsc build` and writes nothing. [Error messages](../reference/errors.md) lists every rule.

### `nsc run`

```bash
nsc run hello.ns
nsc run hello.ns first --second    # Arguments are passed to your program
nsc run --runtime node hello.ns    # Use Node.js even if Bun is installed
```

Input, output, and the exit code are those of your program, and errors point to the original `.ns` line. Imported `.ns` files are compiled automatically. If the check finds an error, the program does not start.

### `nsc test`

```bash
nsc test                           # Run every .test.ns file in tests/
nsc test spec                      # Use another folder
nsc test --runtime node            # Use Node.js even if Bun is installed
```

It compiles your source and tests to `dist/test`, then runs the tests. See [Testing](../guide/debugging.md#write-a-test).

### `nsc dev`

```bash
nsc dev src/                       # Rebuild on every change
nsc dev src/ --run-on-save         # Also run the changed file
nsc dev src/ --outDir build
```

Deleting a `.ns` file deletes its output. Without a folder, `nsc dev` watches `src`.

### `nsc convert`

```bash
nsc convert app.js                 # Writes app.ns
nsc convert app.js --output new.ns
nsc convert app.js --force         # Overwrite an existing file
nsc convert app.js --format        # Re-indent the result
nsc convert app.js --report        # Show a summary
```

The result is compiled back and compared with the original before anything is written. See [Convert JavaScript](../guide/migration.md).

### `nsc upgrade`

```bash
nsc upgrade src/ --check           # List files with version 2 keywords
nsc upgrade src/                   # Rewrite them
```

If any file has a problem, nothing is changed. See [Upgrade from version 2](../guide/upgrade.md).

## Projects

### `nsc init`

```bash
nsc init my-app                    # Create ./my-app
nsc init                           # Use the current directory
nsc init --force                   # Allow a non-empty directory
nsc init my-app --template basic   # The default, and the only template so far
```

Existing files are never overwritten.

### `nsc config`

```bash
nsc config --generate              # Create nsconfig.json
nsc config --show
nsc config --validate
```

See [Configuration](./configuration.md) for every option.

## Debugging

### `nsc debug`

```bash
nsc debug app.ns                   # Start the Node.js debugger
nsc debug app.ns --breakpoint 15   # Pause at line 15
nsc debug app.ns --profile         # Record a CPU profile
```

The debugger shows compiled JavaScript with the same line numbers as your source. Enter `cont`, `next`, `step`, or `exec <code>`, and `.exit` to quit. Open a recorded `.cpuprofile` file in the Performance panel of Chrome DevTools.

## Inspect code

### `nsc analyze`

```bash
nsc analyze src/
nsc analyze src/ --format markdown --output reports/
nsc analyze src/ --bundle-size-limit 1000000 --build-time-budget 5000
```

Reports sizes, compile time, decision points, imports, and files with identical output. The command fails when a limit is exceeded, so you can use it in CI. The format is `html`, `json`, `markdown`, or `text`. The size limit is in bytes and the time budget in milliseconds.

### `nsc analyze-clean`

```bash
nsc analyze-clean                  # Asks before it deletes
nsc analyze-clean --reports-dir custom/ --force
```

Only files created by `nsc analyze` are removed.

### `nsc analytics`

```bash
nsc analytics                      # Current directory
nsc analytics src/ --days 30       # Only recently modified files
nsc analytics --format json
```

### `nsc info`

```bash
nsc info hello.ns
nsc info src/ --detailed
```

### `nsc keywords`

```bash
nsc keywords
nsc keywords --category "Control Flow"
nsc keywords --format json
```

Categories: `Control Flow`, `Variables & Declarations`, `Functions & Methods`, `Operators`, `Console Methods`, `Boolean Values`, `Modules & Imports`, `Error Handling`, `Object-Oriented`, `Async/Await`, `Utility`.

### `nsc complete`

For editor integrations. Prints completions at a position and every problem in the file:

```bash
nsc complete src/app.ns --line 10 --column 5 --format json
nsc complete src/app.ns --line 10 --column 5 --format text
```

### `nsc system`

```bash
nsc system
```

## Short options

| Short | Long | Used by |
| --- | --- | --- |
| `-o` | `--outDir` | `nsc build`, `nsc dev` |
| `-o` | `--output` | `nsc analyze`, `nsc convert` |
| `-f` | `--force` | `nsc convert`, `nsc analyze-clean` |
| `-c` | `--category` | `nsc keywords` |
| `-d` | `--detailed` | `nsc info` |
| `-g`, `-s`, `-v` | `--generate`, `--show`, `--validate` | `nsc config` |
| `-l`, `-c` | `--line`, `--column` | `nsc complete` |
| `-t` | `--template` | `nsc init` |
| `-v` | `--version` | `nsc` on its own |

## Continuous integration

```yaml
name: Build NullScript
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 22
      - run: npm ci
      - run: npx nsc build
      - run: npx nsc analyze src/ --bundle-size-limit 1000000
```

## Get help

- `nsc --help` lists the commands, and `nsc <command> --help` lists the options of one
- [Keywords](../reference/keywords.md) explains every word
- [GitHub issues](https://github.com/nullscript-lang/nullscript/issues) is the place for bugs and requests
