<script setup>
import DefaultTheme, { useLayout } from "vitepress/theme-without-fonts";
import NotFound from "../components/not-found.vue";
import ScrollTop from "../components/scroll-top.vue";
import SiteFooter from "../components/site-footer.vue";
import { useAppearanceReveal } from "./appearance.js";
import { useReveal } from "./reveal.js";

const { hasSidebar } = useLayout();

useAppearanceReveal();
useReveal();
</script>

<template>
  <DefaultTheme.Layout>
    <template #not-found><NotFound /></template>
    <template #layout-bottom>
      <SiteFooter v-if="!hasSidebar" />
      <ScrollTop />
    </template>
  </DefaultTheme.Layout>
</template>
