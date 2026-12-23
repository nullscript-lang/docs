<script setup>
import Icon from "./icon.vue";

defineProps({
  title: { type: String, required: true },
  link: { type: String, default: "" },
  linkText: { type: String, default: "" },
});
</script>

<template>
  <section class="ns-container home-section">
    <div data-reveal>
      <h2>{{ title }}</h2>
      <p class="description"><slot name="description" /></p>
      <a v-if="link" class="more" :href="link"
        >{{ linkText }}<Icon name="arrow-right" size="1rem"
      /></a>
    </div>
    <div class="example" data-reveal><slot /></div>
  </section>
</template>

<style scoped>
.home-section {
  display: grid;
  gap: 2rem;
  padding-block: 3.5rem;
}

.example {
  min-width: 0;
}

h2 {
  max-width: 32rem;
  font-size: 1.875rem;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.025em;
  text-wrap: balance;
}

.description {
  max-width: 32rem;
  margin-top: 1rem;
  color: var(--vp-c-text-2);
  font-size: 1.0625rem;
  line-height: 1.625;
}

.description :deep(code) {
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 0.9em;
}

.description :deep(a) {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 0.25rem;
}

.more {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  margin-top: 0.75rem;
  color: var(--vp-c-brand-1);
  font-weight: 500;
}

.more:hover {
  text-decoration: underline;
  text-underline-offset: 0.25rem;
}

@media (min-width: 48rem) {
  .home-section {
    padding-block: 5rem;
  }

  h2 {
    font-size: 2.25rem;
  }
}

@media (min-width: 64rem) {
  .home-section {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 4rem;
  }
}
</style>
