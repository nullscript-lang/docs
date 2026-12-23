import type { MarkdownRenderer } from "vitepress";

type Token = ReturnType<MarkdownRenderer["parse"]>[number];

function labelTableCells(tokens: Token[]) {
  let labels: string[] = [];
  let column = 0;

  for (const [index, token] of tokens.entries()) {
    if (token.type === "table_open") {
      labels = [];
      token.attrSet("role", "table");
    }
    if (token.type === "tr_open") {
      column = 0;
      token.attrSet("role", "row");
    }
    if (token.type === "th_open") {
      labels.push(tokens[index + 1].content);
      token.attrSet("role", "columnheader");
    }
    if (token.type === "td_open") {
      token.attrSet("role", "cell");
      if (column > 0 && labels.length > 2) {
        token.attrSet("data-label", labels[column]);
      }
      column += 1;
    }
  }
}

function headingBefore(tokens: Token[], index: number) {
  for (let position = index; position > 0; position -= 1) {
    if (tokens[position].type === "heading_open") {
      return tokens[position + 1].content;
    }
  }
  return "this sample";
}

export function extendMarkdown(md: MarkdownRenderer) {
  md.core.ruler.push("table_labels", ({ tokens }) => labelTableCells(tokens));

  const renderFence = md.renderer.rules.fence!;
  md.renderer.rules.fence = (tokens, index, options, env, self) => {
    const block = renderFence(tokens, index, options, env, self);
    const { content, info } = tokens[index];
    if (!env.frontmatter?.runnable || info.trim() !== "nullscript") {
      return block;
    }
    const href = `/playground#code=${encodeURIComponent(content.trimEnd())}`;
    const label = md.utils.escapeHtml(headingBefore(tokens, index));
    return `${block}<a class="try-it" href="${href}" aria-label="Try it: ${label}">Try it</a>\n`;
  };
}
