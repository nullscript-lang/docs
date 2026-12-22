const LEVELS = {
  error: "error",
  assert: "error",
  trace: "error",
  warn: "warning",
};
const METHODS = [
  "log",
  "info",
  "debug",
  "table",
  "dir",
  "dirxml",
  "group",
  "groupCollapsed",
  "warn",
  "error",
  "trace",
];

function describe(value) {
  if (typeof value === "string") {
    return value;
  }
  if (value instanceof Error) {
    return `${value.name}: ${value.message}`;
  }
  if (typeof value !== "object" || value === null) {
    return typeof value === "function" ? value.toString() : String(value);
  }
  try {
    return JSON.stringify(simplify(value, []), null, 2);
  } catch {
    return Object.prototype.toString.call(value);
  }
}

function simplify(value, ancestors) {
  if (typeof value === "bigint") {
    return `${value}n`;
  }
  if (typeof value === "function") {
    return `[Function ${value.name || "anonymous"}]`;
  }
  if (typeof value !== "object" || value === null || value instanceof Date) {
    return value;
  }
  if (value instanceof Error) {
    return describe(value);
  }
  if (ancestors.includes(value)) {
    return "[Circular]";
  }
  const path = [...ancestors, value];
  if (Array.isArray(value) || value instanceof Set) {
    return Array.from(value, (entry) => simplify(entry, path));
  }
  const entries = value instanceof Map ? [...value] : Object.entries(value);
  return Object.fromEntries(
    entries.map(([key, entry]) => [String(key), simplify(entry, path)]),
  );
}

function report(level, values) {
  postMessage({
    type: "output",
    level,
    text: values.map(describe).join(" "),
  });
}

for (const method of METHODS) {
  console[method] = (...values) => report(LEVELS[method] ?? "log", values);
}
console.assert = (condition, ...values) => {
  if (!condition) {
    report("error", ["Assertion failed:", ...values]);
  }
};

addEventListener("error", (event) => {
  event.preventDefault();
  report("error", [event.error ?? event.message]);
});
addEventListener("unhandledrejection", (event) => {
  event.preventDefault();
  report("error", [event.reason]);
});

addEventListener("message", async ({ data }) => {
  const url = URL.createObjectURL(new Blob([data], { type: "text/javascript" }));
  try {
    await import(/* @vite-ignore */ url);
  } catch (error) {
    report("error", [error]);
  } finally {
    URL.revokeObjectURL(url);
    postMessage({ type: "finished" });
  }
});
