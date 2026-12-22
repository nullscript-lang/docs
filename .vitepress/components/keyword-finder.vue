<script setup>
import { computed, ref } from "vue";
import keywords from "../keywords.json";
import { resemblance } from "./resemblance.js";

const query = ref("");

const entries = keywords.map((keyword) => ({
  ...keyword,
  parts:
    keyword.nullscript === keyword.javascript
      ? null
      : resemblance(keyword.javascript, keyword.nullscript),
}));

const matches = computed(() => {
  const text = query.value.trim().toLowerCase();
  if (!text) return [];
  return entries.filter(({ nullscript, javascript, meaning }) =>
    [nullscript, javascript, meaning].some((value) =>
      value.toLowerCase().includes(text),
    ),
  );
});
</script>

<template>
  <div class="keyword-finder">
    <label for="keyword-query">Find a word in either language</label>
    <input
      id="keyword-query"
      v-model="query"
      type="search"
      placeholder="const, awaiting, loop"
      autocomplete="off"
      autocapitalize="off"
      spellcheck="false"
    />
    <p class="count" role="status">
      <template v-if="query.trim()"
        >{{ matches.length }} of {{ entries.length }} words</template
      >
      <template v-else>{{ entries.length }} words, listed by topic below</template>
    </p>
    <ul v-if="matches.length > 0">
      <li v-for="entry in matches" :key="entry.nullscript">
        <span class="javascript">{{ entry.javascript }}</span>
        <strong v-if="entry.parts"
          >{{ entry.parts.addedStart }}<mark>{{ entry.parts.shared }}</mark
          >{{ entry.parts.addedEnd }}</strong
        >
        <strong v-else>{{ entry.nullscript }}</strong>
        <span class="meaning">{{
          entry.parts ? entry.meaning : `${entry.meaning}. Same word`
        }}</span>
      </li>
    </ul>
    <p v-else-if="query.trim()">
      Nothing matches. If it is a built-in name such as <code>Map</code> or
      <code>fetch</code>, it is the same in both languages.
    </p>
  </div>
</template>

<style scoped>
.keyword-finder {
  margin: 24px 0;
}

label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 500;
}

input {
  box-sizing: border-box;
  width: 100%;
  height: 44px;
  padding: 0 16px;
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  background: var(--vp-c-bg-elv);
  font-size: 16px;
}

input::placeholder {
  color: var(--vp-c-text-3);
}

input:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 1px;
}

.count {
  margin: 8px 0 0;
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

ul {
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
}

li {
  display: grid;
  grid-template-columns: 11ch minmax(0, 1fr);
  gap: 0 16px;
  margin: 0;
  padding: 10px 0;
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 14px;
  line-height: 24px;
}

.javascript,
strong {
  font-family: var(--vp-font-family-mono);
}

.javascript {
  color: var(--vp-c-text-2);
}

strong {
  color: var(--ns-added);
  font-weight: 500;
}

mark {
  background: none;
  color: var(--vp-c-text-1);
}

.meaning {
  grid-column: 2;
  color: var(--vp-c-text-2);
}

@media (min-width: 640px) {
  li {
    grid-template-columns: 11ch 12ch minmax(0, 1fr);
  }

  .meaning {
    grid-column: auto;
  }
}
</style>
