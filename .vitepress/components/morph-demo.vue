<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import { resemblance } from "./resemblance.js";

const SAMPLES = [
  {
    name: "Async",
    file: "users",
    lines: [
      "[async|asyncly] [function|func] load(id) {",
      "  [try|trythis] {",
      "    [const|constant] user = [await|awaiting] get(id);",
      "    [if|incase] ([!|not ]user) {",
      "      [throw|throwout] [new|anew] Error(id);",
      "    }",
      "    return user;",
      "  } [catch|catchit] (error) {",
      "    [console|terminal].error(error);",
      "  }",
      "}",
    ],
  },
  {
    name: "Class",
    file: "dog",
    lines: [
      "[class|classdef] Dog [extends|extending] Animal {",
      "  [constructor|construct](name) {",
      "    [super|superior](name);",
      "    [this|thisone].isGood = [true|truthy];",
      "  }",
      "",
      "  [static|statically] adopt(name) {",
      "    return [new|anew] Dog(name);",
      "  }",
      "}",
    ],
  },
  {
    name: "Loop",
    file: "scores",
    lines: [
      "[let|let] best = 0;",
      "",
      "[for|foreach] ([const|constant] n [of|outof] scores) {",
      "  [if|incase] (n [===|equals] null) [continue|continueon];",
      "  [if|incase] (n [>|above] best) {",
      "    best = n;",
      "  }",
      "}",
      "",
      "[console|terminal].log(best);",
    ],
  },
];

const samples = SAMPLES.map(({ name, file, lines }) => {
  let order = 0;
  const pairs = new Map();
  return {
    name,
    file,
    lines: lines.map((line) =>
      line
        .split(/(\[[^\]]+\|[^\]]+\])/)
        .filter(Boolean)
        .map((part) => {
          const match = /^\[(.+)\|(.+)\]$/.exec(part);
          if (!match || match[1] === match[2]) {
            return { text: match ? match[1] : part };
          }
          const [, before, after] = match;
          const pair = { before, after: after.trim() };
          pairs.set(before, pair);
          return { ...resemblance(before, after), key: before, order: order++ };
        }),
    ),
    pairs,
  };
});

const selected = ref(0);
const isNullScript = ref(true);
const isInstant = ref(false);
const active = ref(null);
const sample = computed(() => samples[selected.value]);
let timer;

async function play() {
  clearTimeout(timer);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    isNullScript.value = true;
    return;
  }
  isInstant.value = true;
  isNullScript.value = false;
  await nextTick();
  timer = setTimeout(() => {
    isInstant.value = false;
    isNullScript.value = true;
  }, 900);
}

function select(index) {
  selected.value = index;
  active.value = null;
  play();
}

function show(value) {
  clearTimeout(timer);
  isInstant.value = false;
  isNullScript.value = value;
}

onMounted(play);
onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div class="morph-demo">
    <div class="toolbar">
      <div class="tabs" role="group" aria-label="Example">
        <button
          v-for="(entry, index) in samples"
          :key="entry.name"
          type="button"
          :aria-pressed="index === selected"
          @click="select(index)"
        >
          {{ entry.name }}
        </button>
      </div>
      <div class="switch" role="group" aria-label="Language">
        <button
          type="button"
          :aria-pressed="!isNullScript"
          @click="show(false)"
        >
          JavaScript
        </button>
        <button type="button" :aria-pressed="isNullScript" @click="show(true)">
          NullScript
        </button>
      </div>
    </div>
    <div class="body">
      <pre
        class="code"
        tabindex="0"
        role="region"
        :aria-label="`${sample.file}.${isNullScript ? 'ns' : 'js'}`"
        :class="{ nullscript: isNullScript, instant: isInstant }"
      ><code><span
        v-for="(line, index) in sample.lines" :key="`${selected}-${index}`" class="line"
      ><template v-for="(part, key) in line" :key="key"><span
        v-if="part.key"
        class="word" :class="{ active: active === part.key }"
        :style="{ '--order': part.order }"
      ><span v-if="part.removedStart" class="old"><i>{{ part.removedStart }}</i></span><span
        v-if="part.addedStart" class="new"><i>{{ part.addedStart }}</i></span>{{ part.shared }}<span
        v-if="part.removedEnd" class="old"><i>{{ part.removedEnd }}</i></span><span
        v-if="part.addedEnd" class="new"><i>{{ part.addedEnd }}</i></span></span><template
        v-else>{{ part.text }}</template></template></span></code></pre>
      <dl class="pairs">
        <div
          v-for="pair in sample.pairs.values()"
          :key="pair.before"
          @mouseenter="active = pair.before"
          @mouseleave="active = null"
        >
          <dt>{{ pair.before }}</dt>
          <dd>{{ pair.after }}</dd>
        </div>
      </dl>
    </div>
  </div>
</template>

<style scoped>
.morph-demo {
  container-type: inline-size;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 1rem;
  background: var(--vp-c-bg-elv);
  box-shadow: var(--ns-card-shadow);
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 0.5rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.tabs,
.switch {
  display: flex;
  gap: 0.25rem;
}

.switch {
  padding: 2px;
  border-radius: 0.625rem;
  background: var(--vp-c-bg-soft);
}

button {
  min-height: 2.5rem;
  padding: 0 0.75rem;
  border-radius: 0.5rem;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
  font-weight: 500;
  transition:
    background-color 160ms var(--ns-ease),
    color 160ms var(--ns-ease);
}

.switch button {
  min-height: 2.25rem;
}

button:hover {
  color: var(--vp-c-text-1);
}

button[aria-pressed="true"] {
  background: var(--ns-pressed-bg);
  color: var(--vp-c-text-1);
}

.switch button[aria-pressed="true"] {
  background: var(--vp-c-bg-elv);
  box-shadow: 0 1px 2px rgb(0 0 0 / 16%);
}

.code {
  margin: 0;
  padding: 1.25rem;
  overflow-x: auto;
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 0.8125rem;
  line-height: 1.625rem;
}

.code:focus-visible,
button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: -2px;
}

.line {
  display: block;
  min-height: 1.625rem;
  white-space: pre;
}

.word {
  color: var(--ns-keyword);
  border-radius: 0.25rem;
  transition: background-color 160ms var(--ns-ease);
}

.word.active {
  background: var(--vp-c-brand-soft);
}

.old,
.new {
  display: inline-grid;
  grid-template-columns: 0fr;
  vertical-align: bottom;
  opacity: 0;
  transition:
    grid-template-columns 520ms var(--ns-ease),
    opacity 320ms var(--ns-ease);
  transition-delay: calc(var(--order) * 45ms);
}

.old i,
.new i {
  min-width: 0;
  overflow: hidden;
  font-style: normal;
}

.new {
  color: var(--ns-added);
}

.nullscript .new,
.code:not(.nullscript) .old {
  grid-template-columns: 1fr;
  opacity: 1;
}

.instant :is(.old, .new) {
  transition: none;
}

.pairs {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(10.5rem, 1fr));
  margin: 0;
  padding: 0.75rem 1.25rem 1rem;
  border-top: 1px solid var(--vp-c-divider);
  font-family: var(--vp-font-family-mono);
  font-size: 0.8125rem;
  line-height: 1.75rem;
}

.pairs div {
  display: flex;
  gap: 0.75rem;
}

.pairs dt {
  flex: 0 0 11ch;
  color: var(--vp-c-text-2);
}

.pairs dd {
  margin: 0;
  color: var(--vp-c-text-1);
}

@media (max-width: 359px) {
  .code {
    padding: 0.75rem;
    font-size: 0.6875rem;
    line-height: 1.5rem;
  }

  .line {
    min-height: 1.5rem;
  }
}

@media (max-width: 639px) {
  button,
  .switch button {
    min-height: 2.75rem;
  }
}

@media (min-width: 640px) {
  .code {
    padding: 1.5rem;
    font-size: 0.9375rem;
    line-height: 1.875rem;
  }

  .line {
    min-height: 1.875rem;
  }
}

@container (min-width: 36rem) {
  .body {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 14.5rem;
  }

  .code {
    min-height: 21.75rem;
  }

  .pairs {
    display: block;
    padding: 1.5rem;
    border-top: 0;
    border-left: 1px solid var(--vp-c-divider);
  }
}

@media (prefers-reduced-motion: reduce) {
  .old,
  .new {
    transition: none;
  }
}
</style>
