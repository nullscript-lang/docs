import { createHash } from "node:crypto";
import type { HeadConfig, TransformContext } from "vitepress";

export const SITE = "https://nullscript.js.org";

const ANALYTICS = [
  "https://*.google-analytics.com",
  "https://*.analytics.google.com",
  "https://*.googletagmanager.com",
  "https://www.google.com",
];

const PRELOADED_FONTS = /onest-latin-wght-normal\.[^/]+\.woff2$/;

export function pageHead({
  assets,
  page,
  title,
  description,
}: TransformContext): HeadConfig[] {
  const fonts: HeadConfig[] = assets
    .filter((file) => PRELOADED_FONTS.test(file))
    .map((href) => [
      "link",
      { rel: "preload", href, as: "font", type: "font/woff2", crossorigin: "" },
    ]);

  if (page === "404.md") {
    return [...fonts, ["meta", { name: "robots", content: "noindex" }]];
  }

  const url = `${SITE}/${page.replace(/(^|\/)index\.md$|\.md$/, "$1")}`;
  return [
    ...fonts,
    ["link", { rel: "canonical", href: url }],
    ["meta", { property: "og:url", content: url }],
    ["meta", { property: "og:title", content: title }],
    ["meta", { property: "og:description", content: description }],
    ["meta", { name: "twitter:title", content: title }],
    ["meta", { name: "twitter:description", content: description }],
  ];
}

export function addSecurityPolicy(html: string) {
  const hashes = [...html.matchAll(/<script([^>]*)>([^]*?)<\/script>/g)]
    .filter(([, attributes, body]) => !/\ssrc=/.test(attributes) && body)
    .map(
      ([, , body]) =>
        `'sha256-${createHash("sha256").update(body).digest("base64")}'`,
    );

  const policy = [
    "default-src 'self'",
    `script-src 'self' 'wasm-unsafe-eval' https://www.googletagmanager.com ${hashes.join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: ${ANALYTICS.join(" ")}`,
    "font-src 'self' data:",
    `connect-src 'self' ${ANALYTICS.join(" ")}`,
    "worker-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");

  return html.replace(
    /<meta charset="[^"]*">/i,
    (charset) =>
      `${charset}\n    <meta http-equiv="Content-Security-Policy" content="${policy}">\n    <meta name="referrer" content="strict-origin-when-cross-origin">`,
  );
}
