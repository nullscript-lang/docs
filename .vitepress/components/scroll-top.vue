<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import Icon from "./icon.vue";
import { scrollToTop } from "../theme/scroll.js";

const isVisible = ref(false);

function update() {
  isVisible.value = scrollY > innerHeight * 0.75;
}

onMounted(() => {
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update, { passive: true });
  update();
});

onBeforeUnmount(() => {
  removeEventListener("scroll", update);
  removeEventListener("resize", update);
});
</script>

<template>
  <button
    type="button"
    class="scroll-top"
    :class="{ visible: isVisible }"
    aria-label="Scroll to top"
    @click="scrollToTop"
  >
    <Icon name="arrow-up" />
  </button>
</template>

<style scoped>
.scroll-top {
  position: fixed;
  right: max(1.5rem, env(safe-area-inset-right));
  bottom: max(1.5rem, env(safe-area-inset-bottom));
  z-index: var(--vp-z-index-footer);
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 50%;
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-text-1);
  opacity: 0;
  visibility: hidden;
  translate: 0 0.5rem;
  transition:
    opacity 200ms var(--ns-ease),
    translate 200ms var(--ns-ease),
    background-color 160ms var(--ns-ease),
    visibility 200ms;
}

.scroll-top.visible {
  opacity: 1;
  visibility: visible;
  translate: 0 0;
}

.scroll-top:hover {
  background: var(--vp-c-bg-soft);
}

.scroll-top:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .scroll-top {
    transition: none;
  }
}
</style>
