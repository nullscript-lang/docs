import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const docs = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const compiler = path.resolve(process.argv[2] ?? path.join(docs, "../nullscript"));

execFileSync("npm", ["run", "build:wasm"], {
  cwd: compiler,
  stdio: "inherit",
  shell: process.platform === "win32",
});
copyFileSync(
  path.join(compiler, "target/wasm32-unknown-unknown/release/nullscript.wasm"),
  path.join(docs, ".vitepress/playground/nullscript.wasm"),
);

const grammar = path.join(
  compiler,
  "../vscode-extension/syntaxes/nullscript.tmLanguage.json",
);
if (existsSync(grammar)) {
  copyFileSync(grammar, path.join(docs, ".vitepress/nullscript.tmLanguage.json"));
}
