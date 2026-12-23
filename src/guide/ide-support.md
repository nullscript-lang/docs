---
description: "Highlight NullScript in Vim, Neovim, Emacs, Monaco, and editors that read TextMate grammars."
---

# Other editors

Only [VS Code](./vscode-extension.md) has an official extension. For other editors, the settings below add basic keyword highlighting.

If your editor lets you pick a language for a file type, choosing JavaScript for `.ns` files is a good start. Strings and comments look right, but most NullScript words stay uncolored.

## Vim and Neovim

Create a Vim syntax file:

```vim
" Place in ~/.vim/syntax/nullscript.vim
if exists("b:current_syntax")
  finish
endif

" NullScript keywords
syn keyword nsKeyword incase orelse foreach whilst do switchon case
syn keyword nsKeyword bydefault breakout continueon return let constant var
syn keyword nsKeyword func and or not equals notequals above
syn keyword nsKeyword below atleast atmost typename isinstance within outof
syn keyword nsKeyword terminal truthy falsy null undefined importing exporting
syn keyword nsKeyword trythis catchit finallydo throwout classdef extending anew
syn keyword nsKeyword thisone superior statically deleting construct getter setter
syn keyword nsKeyword asyncly awaiting yielding voiding debugnow withscope

" Comments
syn match nsComment "//.*$"
syn region nsComment start="/\*" end="\*/"

" Strings
syn region nsString start='"' skip='\\"' end='"'
syn region nsString start="'" skip="\\'" end="'"

" Numbers
syn match nsNumber "\d\+"
syn match nsNumber "\d\+\.\d\+"

" Highlight groups
hi def link nsKeyword Keyword
hi def link nsComment Comment
hi def link nsString String
hi def link nsNumber Number

let b:current_syntax = "nullscript"
```

## Emacs

Create a major mode for NullScript:

```elisp
;; nullscript-mode.el
(defvar nullscript-keywords
  '("incase" "orelse" "foreach" "whilst" "do" "switchon"
    "case" "bydefault" "breakout" "continueon" "return" "let"
    "constant" "var" "func" "and" "or" "not"
    "equals" "notequals" "above" "below" "atleast" "atmost"
    "typename" "isinstance" "within" "outof" "terminal" "truthy"
    "falsy" "null" "undefined" "importing" "exporting" "trythis"
    "catchit" "finallydo" "throwout" "classdef" "extending" "anew"
    "thisone" "superior" "statically" "deleting" "construct" "getter"
    "setter" "asyncly" "awaiting" "yielding" "voiding" "debugnow"
    "withscope"))

(defvar nullscript-font-lock-keywords
  `((,(regexp-opt nullscript-keywords 'words) . font-lock-keyword-face)))

(define-derived-mode nullscript-mode javascript-mode "NullScript"
  "Major mode for editing NullScript files."
  (setq font-lock-defaults '(nullscript-font-lock-keywords)))

(add-to-list 'auto-mode-alist '("\\.ns\\'" . nullscript-mode))
```

## Monaco

Add NullScript support to Monaco (used in VS Code Web):

```javascript
import * as monaco from "monaco-editor";

// Register NullScript language
monaco.languages.register({ id: "nullscript" });

// Add syntax highlighting
monaco.languages.setMonarchTokensProvider("nullscript", {
  tokenizer: {
    root: [
      [
        /\b(incase|orelse|foreach|whilst|do|switchon|case|bydefault|breakout|continueon|return|let|constant|var|func|and|or|not|equals|notequals|above|below|atleast|atmost|typename|isinstance|within|outof|terminal|truthy|falsy|null|undefined|importing|exporting|trythis|catchit|finallydo|throwout|classdef|extending|anew|thisone|superior|statically|deleting|construct|getter|setter|asyncly|awaiting|yielding|voiding|debugnow|withscope)\b/,
        "keyword",
      ],
      [/"([^"\\]|\\.)*$/, "string.invalid"],
      [/"/, "string", "@string_double"],
      [/'/, "string", "@string_single"],
      [/\/\/.*$/, "comment"],
      [/\/\*/, "comment", "@comment"],
      [/\d+(\.\d+)?/, "number"],
    ],
    string_double: [
      [/[^\\"]+/, "string"],
      [/\\./, "string.escape"],
      [/"/, "string", "@pop"],
    ],
    string_single: [
      [/[^\\']+/, "string"],
      [/\\./, "string.escape"],
      [/'/, "string", "@pop"],
    ],
    comment: [
      [/[^\/*]+/, "comment"],
      [/\*\//, "comment", "@pop"],
      [/[\/*]/, "comment"],
    ],
  },
});

// Add auto-completion
monaco.languages.registerCompletionItemProvider("nullscript", {
  provideCompletionItems: (model, position) => {
    const suggestions = [
      {
        label: "func",
        kind: monaco.languages.CompletionItemKind.Keyword,
        insertText: "func ${1:functionName}(${2:params}) {\n\t$0\n}",
        insertTextRules:
          monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
      },
      {
        label: "incase",
        kind: monaco.languages.CompletionItemKind.Keyword,
        insertText: "incase (${1:condition}) {\n\t$0\n}",
        insertTextRules:
          monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
      },
      // Add more completions...
    ];
    return { suggestions };
  },
});
```

## Build your own

`nsc complete` prints completions and problems as JSON, so any editor that can run a command can use it:

```bash
nsc complete src/main.ns --line 10 --column 5 --format json
```

`nsc keywords --format json` prints every keyword. The VS Code extension's [TextMate grammar](https://github.com/nullscript-lang/nullscript-intelligence/blob/main/syntaxes/nullscript.tmLanguage.json) also works in Sublime Text and other editors that read that format.
