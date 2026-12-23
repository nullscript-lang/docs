---
description: "Every option in nsconfig.json, its default, and which nsc commands use it."
---

# Configuration

`nsconfig.json` in your project folder tells `nsc` where files are. Create one with:

```bash
nsc config --generate
```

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

The file is optional. Without it, `nsc` uses exactly these values.

## Options

| Option | What it does | Used by |
| --- | --- | --- |
| `rootDir` | Where your source files are | `nsc build` without a path |
| `outDir` | Where compiled files go | `nsc build`, `nsc dev` |
| `include` | Which files to build | `nsc build` without a path |
| `exclude` | What to skip | Every command that scans a folder |
| `reports.dir` | Where reports go | `nsc analyze`, `nsc analyze-clean`, `nsc debug --profile` |
| `reports.defaultFormat` | `html`, `json`, or `text` | `nsc analyze` |

Options you type on the command line win over the file.

## Patterns

| Pattern | Matches |
| --- | --- |
| `src/**/*.ns` | Every `.ns` file in `src`, at any depth |
| `src/*.ns` | Only files directly in `src` |
| `dist` in `exclude` | Any file or folder named `dist` |
| `src/drafts` in `exclude` | That folder only |

`node_modules` and `.git` are always skipped.

## Rules

- All fields are required
- An unknown field is an error, so typos do not go unnoticed
- `nsc` reads the file from the folder you run it in

Check a file with `nsc config --validate`, and see the values in use with `nsc config --show`.
