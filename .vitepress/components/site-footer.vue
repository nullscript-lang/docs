<script setup>
const LINKS = [
  { text: "GitHub", href: "https://github.com/nullscript-lang/nullscript" },
  { text: "npm", href: "https://www.npmjs.com/package/nullscript" },
  {
    text: "Report a bug",
    href: "https://github.com/nullscript-lang/nullscript/issues",
  },
];
</script>

<template>
  <footer class="ns-container">
    <div>
      <p>
        NullScript is made by the NullScript Language Team and free under the
        MIT license
      </p>
      <ul>
        <li><a href="/guide/introduction">Docs</a></li>
        <li v-for="link in LINKS" :key="link.text">
          <a :href="link.href" target="_blank" rel="noopener noreferrer"
            >{{ link.text
            }}<span class="visually-hidden"> (opens in a new tab)</span></a
          >
        </li>
      </ul>
    </div>
  </footer>
</template>

<style scoped>
footer > div {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-block: 2rem;
  border-top: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
}

ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

a {
  display: flex;
  align-items: center;
  min-height: 2.75rem;
  transition: color 160ms var(--ns-ease);
}

a:hover {
  color: var(--vp-c-text-1);
}

@media (min-width: 48rem) {
  footer > div {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
