import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/onest";
import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme-without-fonts";
import { h } from "vue";
import KeywordFinder from "../components/keyword-finder.vue";
import MorphDemo from "../components/morph-demo.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      "home-hero-after": () =>
        h("div", { class: "ns-hero-stage" }, h(MorphDemo)),
    }),
  enhanceApp({ app }) {
    app.component("KeywordFinder", KeywordFinder);
    app.component("MorphDemo", MorphDemo);
  },
} satisfies Theme;
