import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/onest";
import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme-without-fonts";
import Home from "../components/home.vue";
import KeywordFinder from "../components/keyword-finder.vue";
import MorphDemo from "../components/morph-demo.vue";
import "./custom.css";
import Layout from "./layout.vue";
import { scrollToTop } from "./scroll.js";

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app, router }) {
    app.component("landing", Home);
    app.component("KeywordFinder", KeywordFinder);
    app.component("MorphDemo", MorphDemo);
    router.onBeforeRouteChange = (href) => {
      if (!router.route.component || href !== location.pathname) return;
      document.querySelector<HTMLElement>(".VPNavBarHamburger.active")?.click();
      scrollToTop();
      return false;
    };
  },
} satisfies Theme;
