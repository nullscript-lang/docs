import { defineConfig } from "vitepress";
import { addSecurityPolicy, pageHead, SITE } from "./head.ts";
import { extendMarkdown } from "./markdown.ts";
import grammar from "./nullscript.tmLanguage.json" with { type: "json" };

const DESCRIPTION =
  "NullScript is a parody language whose keywords look like the JavaScript words they replace. It compiles to plain JavaScript.";
const IMAGE_TEXT = "JavaScript's closest cousin, next to a NullScript example";

export default defineConfig({
  title: "NullScript",
  description: DESCRIPTION,

  base: "/",
  srcDir: "src",
  sitemap: { hostname: SITE },

  appearance: true,
  cleanUrls: true,
  metaChunk: true,

  markdown: {
    languages: [{ ...grammar, name: "nullscript" }],
    config: extendMarkdown,
  },

  transformHead: pageHead,
  transformHtml: addSecurityPolicy,

  head: [
    [
      "link",
      { rel: "icon", href: "/favicon.png", sizes: "48x48", type: "image/png" },
    ],
    [
      "link",
      {
        rel: "icon",
        href: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
    ["link", { rel: "apple-touch-icon", href: "/apple-touch-icon.png" }],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:site_name", content: "NullScript" }],
    ["meta", { property: "og:image", content: `${SITE}/og-image.png` }],
    ["meta", { property: "og:image:width", content: "1200" }],
    ["meta", { property: "og:image:height", content: "630" }],
    ["meta", { property: "og:image:alt", content: IMAGE_TEXT }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ["meta", { name: "twitter:image", content: `${SITE}/og-image.png` }],
    ["meta", { name: "twitter:image:alt", content: IMAGE_TEXT }],

    [
      "script",
      {
        async: "",
        src: "https://www.googletagmanager.com/gtag/js?id=G-NXS0RYNB3C",
      },
    ],
    [
      "script",
      {},
      `
       window.dataLayer = window.dataLayer || [];
       function gtag(){dataLayer.push(arguments);}
       gtag('js', new Date());
       gtag('config', 'G-NXS0RYNB3C');
      `,
    ],
  ],

  themeConfig: {
    logo: {
      src: "/logo.svg",
      alt: "",
    },

    nav: [
      {
        text: "Guide",
        link: "/guide/introduction",
        activeMatch: "^/(guide|language|cli|community)/",
      },
      { text: "Examples", link: "/examples/basic", activeMatch: "^/examples/" },
      { text: "Playground", link: "/playground" },
      {
        text: "Reference",
        link: "/reference/keywords",
        activeMatch: "^/reference/",
      },
    ],

    sidebar: [
      {
        text: "Get started",
        items: [
          { text: "Introduction", link: "/guide/introduction" },
          { text: "Installation", link: "/guide/installation" },
          { text: "Quick start", link: "/guide/getting-started" },
          { text: "How keywords work", link: "/guide/basic-concepts" },
        ],
      },
      {
        text: "Language",
        items: [
          { text: "Variables and values", link: "/language/values" },
          { text: "Conditions", link: "/language/conditions" },
          { text: "Loops", link: "/language/loops" },
          { text: "Functions", link: "/language/functions" },
          { text: "Classes", link: "/guide/classes" },
          { text: "Errors", link: "/language/errors" },
          { text: "Async code", link: "/guide/async-patterns" },
          { text: "Modules", link: "/guide/modules" },
        ],
      },
      {
        text: "Guides",
        items: [
          { text: "Convert JavaScript", link: "/guide/migration" },
          { text: "Upgrade from version 2", link: "/guide/upgrade" },
          {
            text: "JavaScript compatibility",
            link: "/guide/javascript-compatibility",
          },
          { text: "Testing and debugging", link: "/guide/debugging" },
          { text: "Best practices", link: "/guide/best-practices" },
        ],
      },
      {
        text: "Examples",
        items: [
          { text: "Playground", link: "/playground" },
          { text: "Basic examples", link: "/examples/basic" },
          { text: "Advanced examples", link: "/examples/advanced" },
        ],
      },
      {
        text: "Tools",
        items: [
          { text: "Command line", link: "/cli/usage" },
          { text: "Configuration", link: "/cli/configuration" },
          { text: "VS Code", link: "/guide/vscode-extension" },
          { text: "Other editors", link: "/guide/ide-support" },
        ],
      },
      {
        text: "Reference",
        items: [
          { text: "Keywords", link: "/reference/keywords" },
          { text: "Syntax", link: "/reference/syntax" },
          { text: "Error messages", link: "/reference/errors" },
        ],
      },
      {
        text: "Community",
        items: [
          { text: "Questions", link: "/community/faq" },
          { text: "Contributing", link: "/community/contribute" },
        ],
      },
    ],

    search: { provider: "local" },
    outline: { level: 2 },
    editLink: {
      pattern: "https://github.com/nullscript-lang/docs/edit/main/src/:path",
      text: "Edit this page",
    },

    socialLinks: [
      { icon: "github", link: "https://github.com/nullscript-lang/nullscript" },
      { icon: "npm", link: "https://www.npmjs.com/package/nullscript" },
    ],
  },
});
