import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/space-grotesk";
import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme-without-fonts";
import { h } from "vue";
import TranslateDemo from "../components/translate-demo.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      "home-hero-image": () => h(TranslateDemo),
    }),
  enhanceApp({ app }) {
    app.component("TranslateDemo", TranslateDemo);
  },
} satisfies Theme;
