<script setup>
import { VPButton } from "vitepress/theme-without-fonts";
import { resemblance } from "./resemblance.js";

const SAMPLE = [
  "[try|trythis] {",
  "  open(page);",
  "} [catch|catchit] {",
  "  page = undefined;",
  "} [finally|finallydo] {",
  "  goHome();",
  "}",
];

const lines = SAMPLE.map((line) =>
  line
    .split(/(\[[^\]]+\])/)
    .filter(Boolean)
    .map((part) => {
      const match = /^\[(.+)\|(.+)\]$/.exec(part);
      return match ? resemblance(match[1], match[2]) : { text: part };
    }),
);
</script>

<template>
  <div class="ns-container not-found">
    <div>
      <h1>This page is undefined</h1>
      <p>
        That is an error in both languages. The address may be misspelled, or
        the page may have moved.
      </p>
      <div class="actions">
        <VPButton text="Go to the home page" href="/" />
        <VPButton
          theme="alt"
          text="Look up a keyword"
          href="/reference/keywords"
        />
      </div>
    </div>
    <pre
      aria-hidden="true"
    ><code><span v-for="(line, index) in lines" :key="index" class="line"><template v-for="(part, key) in line" :key="key"><template v-if="part.text">{{ part.text }}</template><span v-else class="word">{{ part.shared }}<i>{{ part.addedEnd }}</i></span></template></span></code></pre>
  </div>
</template>

<style scoped>
.not-found {
  display: grid;
  gap: 2.5rem;
  padding-block: 3.5rem 4.5rem;
}

h1 {
  font-size: 2.5rem;
  font-weight: 600;
  line-height: 1.04;
  letter-spacing: -0.03em;
  text-wrap: balance;
}

p {
  max-width: 27.5rem;
  padding-top: 1.25rem;
  color: var(--vp-c-text-2);
  font-size: 1.125rem;
  line-height: 1.75rem;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding-top: 1.75rem;
}

pre {
  margin: 0;
  padding: 1.5rem;
  overflow-x: auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.875rem;
  background: var(--vp-c-bg-elv);
  font-family: var(--vp-font-family-mono);
  font-size: 0.9375rem;
  line-height: 1.875rem;
}

.line {
  display: block;
}

.word {
  color: var(--ns-keyword);
}

i {
  color: var(--ns-added);
  font-style: normal;
}

@media (min-width: 960px) {
  .not-found {
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    gap: 4rem;
    align-items: center;
    min-height: calc(100vh - var(--vp-nav-height) - 7rem);
    padding-block: 3rem;
  }

  h1 {
    font-size: 3.5rem;
  }

  pre {
    padding: 2rem;
    font-size: 1.0625rem;
    line-height: 2.125rem;
  }
}
</style>
