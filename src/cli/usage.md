# Command line

The `nsc` command builds, runs, converts, and inspects NullScript code. Run `nsc <command> --help` for every option.

## Installation

```bash
npm install -g nullscript
```

Prebuilt binaries are included for macOS and Linux (x64 and arm64) and Windows (x64). `nsc run`, `nsc debug`, and `nsc dev --run-on-save` need [Node.js](https://nodejs.org).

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
- If any file has an error, every problem is listed and nothing is written.

```
❌ src/main.ns:3:5 Cannot use 'model' as a name because it is the NullScript keyword for 'class'.
   let model = 1;
       ^^^^^
```

### `nsc run`

```bash
nsc run hello.ns
nsc run hello.ns first --second    # Arguments are passed to your program
```

Input, output, and the exit code are those of your program, and errors point to the original `.ns` line. Imported `.ns` files are compiled automatically.

### `nsc dev`

```bash
nsc dev src/                       # Rebuild on every change
nsc dev src/ --run-on-save         # Also run the changed file
nsc dev src/ --outDir build
```

Deleting a `.ns` file deletes its output.

### `nsc convert`

```bash
nsc convert app.js                 # Writes app.ns
nsc convert app.js --output new.ns
nsc convert app.js --force         # Overwrite an existing file
nsc convert app.js --format        # Re-indent the result
nsc convert app.js --report        # Show a summary
```

The result is compiled back and compared with the original before anything is written. See the [Migration Guide](/guide/migration).

## Projects

### `nsc init`

```bash
nsc init my-app                    # Create ./my-app
nsc init                           # Use the current directory
nsc init --force                   # Allow a non-empty directory
```

Existing files are never overwritten.

### `nsc config`

```bash
nsc config --generate              # Create nsconfig.json
nsc config --show
nsc config --validate
```

`nsconfig.json` is read from the current directory:

```json
{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist",
    "reports": {
      "dir": "reports",
      "defaultFormat": "html"
    }
  },
  "include": ["src/**/*.ns"],
  "exclude": ["node_modules", "dist", "reports"]
}
```

| Option | Used by |
| --- | --- |
| `rootDir` | `nsc build` without a path |
| `outDir` | `nsc build` and `nsc dev` |
| `include` | `nsc build` without a path |
| `exclude` | Every command that scans a directory |
| `reports.dir` | `nsc analyze`, `nsc analyze-clean`, and `nsc debug --profile` |
| `reports.defaultFormat` | `nsc analyze` (`html`, `json`, or `text`) |

All fields are required and unknown fields are errors. An `exclude` entry is a file or directory name, a path, or a pattern with `*`.

## Debugging

### `nsc debug`

```bash
nsc debug app.ns                   # Start the Node.js debugger
nsc debug app.ns --breakpoint 15   # Pause at line 15
nsc debug app.ns --profile         # Record a CPU profile
```

The debugger shows compiled JavaScript with the same line numbers as your source. Enter `cont`, `next`, `step`, or `exec <code>`, and `.exit` to quit. Open a recorded `.cpuprofile` file in the Performance panel of Chrome DevTools.

## Inspecting Code

### `nsc analyze`

```bash
nsc analyze src/
nsc analyze src/ --format markdown --output reports/
nsc analyze src/ --bundle-size-limit 1000000 --build-time-budget 5000
```

Reports sizes, compile time, decision points, imports, and files with identical output. The command fails when a limit is exceeded, so you can use it in CI. The size limit is in bytes and the time budget in milliseconds.

### `nsc analyze-clean`

```bash
nsc analyze-clean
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

Categories: `Control Flow`, `Variables & Declarations`, `Functions & Methods`, `Operators`, `Console Methods`, `Global Objects`, `Global Functions`, `Timing Functions`, `Boolean Values`, `Modules & Imports`, `Error Handling`, `Object-Oriented`, `Async/Await`, `Utility`.

### `nsc complete`

For editor integrations. Prints completions at a position and every problem in the file:

```bash
nsc complete src/app.ns --line 10 --column 5 --format json
```

### `nsc system`

```bash
nsc system
```

## Continuous integration

```yaml
name: Build NullScript
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      - run: npx nsc build
      - run: npx nsc analyze src/ --bundle-size-limit 1000000
```

## Getting help

- CLI Help: `nsc --help` or `nsc <command> --help`
- Keywords: [Keywords Reference](/reference/keywords)
- Issues: [Report bugs and feature requests](https://github.com/nullscript-lang/nullscript/issues)
