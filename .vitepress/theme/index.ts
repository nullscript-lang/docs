import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/onest";
import "@fontsource/gochi-hand/latin-400.css";
import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme-without-fonts";
import { h } from "vue";
import MarkupDemo from "../components/markup-demo.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      "home-hero-after": () =>
        h("div", { class: "ns-hero-stage" }, h(MarkupDemo)),
    }),
  enhanceApp({ app }) {
    app.component("MarkupDemo", MarkupDemo);
  },
} satisfies Theme;
