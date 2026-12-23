export const words = [
  { javascript: "const", nullscript: "constant" },
  { javascript: "async", nullscript: "asyncly" },
  { javascript: "for", nullscript: "foreach" },
  { javascript: "try", nullscript: "trythis" },
  { javascript: "new", nullscript: "anew" },
];

export const translations = [
  { nullscript: "a equals b;", javascript: "a === b;" },
  {
    nullscript: "constant seen = anew Map();",
    javascript: "const seen = new Map();",
  },
  {
    nullscript: 'terminal.log("truthy");',
    javascript: 'console.log("truthy");',
  },
  { nullscript: "ticket.constant;", javascript: "ticket.constant;" },
];

export const mistakes = [
  {
    code: "const limit = 3;",
    message: "Use 'constant' instead of the JavaScript keyword 'const'.",
  },
  {
    code: "constnt limit = 3;",
    message: "'constnt' is not a keyword, so 'limit' cannot follow it.",
  },
  {
    code: "incase (limit = 4)",
    source: "incase (limit = 4) go();",
    message: "This changes a value instead of comparing it.",
  },
  {
    code: "total equals NaN",
    source: "incase (total equals NaN) go();",
    message: "Nothing equals 'NaN', not even 'NaN'.",
  },
];

export const commands = [
  { command: "nsc convert app.js", result: "app.ns" },
  { command: "nsc build app.ns", result: "dist/app.js" },
];
