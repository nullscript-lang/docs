import { defineConfig } from "vitepress";
import grammar from "./nullscript.tmLanguage.json" with { type: "json" };

const TITLE = "NullScript - JavaScript, but it says whatever";
const DESCRIPTION =
  "NullScript replaces JavaScript keywords with plain, slightly rude English and compiles to ordinary JavaScript.";

export default defineConfig({
  title: "NullScript",
  description:
    DESCRIPTION,

  base: "/",
  srcDir: "src",
  sitemap: { hostname: "https://nullscript.js.org" },

  appearance: true,
  cleanUrls: true,
  metaChunk: true,

  markdown: {
    languages: [{ ...grammar, name: "nullscript" }],
  },

  head: [
    ["link", { rel: "icon", href: "/logo.png" }],
    ["link", { rel: "apple-touch-icon", href: "/logo.png" }],
    ["meta", { property: "og:type", content: "website" }],
    [
      "meta",
      {
        property: "og:title",
        content: TITLE,
      },
    ],
    [
      "meta",
      {
        property: "og:description",
        content:
          DESCRIPTION,
      },
    ],
    ["meta", { property: "og:image", content: "https://nullscript.js.org/og-image.png" }],
    ["meta", { property: "og:url", content: "https://nullscript.js.org" }],
    // Twitter
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    [
      "meta",
      {
        name: "twitter:title",
        content: TITLE,
      },
    ],
    [
      "meta",
      {
        name: "twitter:description",
        content:
          DESCRIPTION,
      },
    ],
    ["meta", { name: "twitter:image", content: "https://nullscript.js.org/og-image.png" }],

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
      src: "/logo.png",
      alt: "NullScript Logo",
    },

    nav: [
      { text: "Guide", link: "/guide/introduction", activeMatch: "^/(guide|cli|community)/" },
      { text: "Examples", link: "/examples/basic", activeMatch: "^/examples/" },
      { text: "Playground", link: "/playground" },
      { text: "Reference", link: "/reference/keywords", activeMatch: "^/reference/" },
    ],

    sidebar: [
      {
        text: "Get started",
        items: [
          { text: "Introduction", link: "/guide/introduction" },
          { text: "Installation", link: "/guide/installation" },
          { text: "Quick start", link: "/guide/getting-started" },
        ],
      },
      {
        text: "Guide",
        items: [
          { text: "Basic concepts", link: "/guide/basic-concepts" },
          { text: "Classes", link: "/guide/classes" },
          { text: "Async code", link: "/guide/async-patterns" },
          { text: "Modules", link: "/guide/modules" },
          { text: "Best practices", link: "/guide/best-practices" },
          { text: "JavaScript compatibility", link: "/guide/javascript-compatibility" },
          { text: "Convert existing code", link: "/guide/migration" },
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
          { text: "VS Code", link: "/guide/vscode-extension" },
          { text: "Other editors", link: "/guide/ide-support" },
        ],
      },
      {
        text: "Reference",
        items: [
          { text: "Keywords", link: "/reference/keywords" },
          { text: "Syntax", link: "/reference/syntax" },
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

    footer: {
      message: "Released under the MIT License.",
      copyright: "Copyright © 2025-present NullScript Language Team",
    },

    socialLinks: [
      { icon: "github", link: "https://github.com/nullscript-lang/nullscript" },
    ],
  },
});
