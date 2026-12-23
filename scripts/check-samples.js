import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import {
  mistakes,
  translations,
} from "../.vitepress/components/home-examples.js";
import { instantiateCompiler } from "../.vitepress/playground/instantiate.js";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const compile = await instantiateCompiler(
  readFileSync(path.join(root, ".vitepress/playground/nullscript.wasm")),
);

const FRAGMENT_CODES = new Set(["unknown-name", "unused-name"]);

const pages = readdirSync(path.join(root, "src"), { recursive: true })
  .filter((file) => file.endsWith(".md"))
  .map((file) => path.join("src", file));

let samples = 0;
let failures = 0;

for (const page of pages) {
  const text = readFileSync(path.join(root, page), "utf8");
  for (const match of text.matchAll(/^```nullscript\n(.*?)^```/gms)) {
    samples += 1;
    const firstLine = text.slice(0, match.index).split("\n").length;
    for (const { line, column, message, code } of compile(match[1])
      .diagnostics) {
      if (FRAGMENT_CODES.has(code)) continue;
      failures += 1;
      console.error(`${page}:${firstLine + line}:${column} ${message}`);
    }
  }
}

for (const { nullscript, javascript } of translations) {
  samples += 1;
  const { code } = compile(nullscript);
  if (code === javascript) continue;
  failures += 1;
  console.error(`Home page: '${nullscript}' compiles to '${code}'`);
}

for (const { code, source = code, message } of mistakes) {
  samples += 1;
  if (compile(source).diagnostics[0]?.message === message) continue;
  failures += 1;
  console.error(`Home page: '${source}' no longer reports '${message}'`);
}

console.log(`Checked ${samples} samples in ${pages.length} pages.`);
process.exitCode = failures > 0 ? 1 : 0;
