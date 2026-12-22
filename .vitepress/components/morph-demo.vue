<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import { resemblance } from "./resemblance.js";

const SAMPLES = [
  {
    name: "Async",
    file: "users",
    lines: [
      "[async|asyncly] [function|func] loadUser(id) {",
      "  [try|trythis] {",
      "    [const|constant] response = [await|awaiting] fetch(`/users/${id}`);",
      "    [if|incase] ([!|not ]response.ok) [throw|throwout] [new|anew] Error(id);",
      "    return [await|awaiting] response.json();",
      "  } [catch|catchit] (error) {",
      "    [console|terminal].error(error.message);",
      "  }",
      "}",
    ],
  },
  {
    name: "Class",
    file: "dog",
    lines: [
      "[export|exporting] [class|classdef] Dog [extends|extending] Animal {",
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
      "[for|foreach] ([const|constant] score [of|outof] scores) {",
      "  [if|incase] (score [===|equals] null) [continue|continueon];",
      "  [if|incase] (score [>|above] best [&&|and] score [<=|atmost] 100) {",
      "    best = score;",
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
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-elv);
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 16px;
  padding: 8px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.tabs,
.switch {
  display: flex;
  gap: 4px;
}

.switch {
  padding: 2px;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
}

button {
  min-height: 40px;
  padding: 0 12px;
  border-radius: 8px;
  color: var(--vp-c-text-2);
  font-size: 14px;
  font-weight: 500;
  transition:
    background-color 160ms var(--ns-ease),
    color 160ms var(--ns-ease);
}

.switch button {
  min-height: 36px;
}

button:hover {
  color: var(--vp-c-text-1);
}

button[aria-pressed="true"] {
  background: var(--vp-button-alt-bg);
  color: var(--vp-c-text-1);
}

.switch button[aria-pressed="true"] {
  background: var(--vp-c-bg-elv);
  box-shadow: 0 1px 2px rgb(0 0 0 / 16%);
}

.code {
  margin: 0;
  padding: 20px;
  overflow-x: auto;
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  line-height: 26px;
}

.code:focus-visible,
button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: -2px;
}

.line {
  display: block;
  min-height: 26px;
  white-space: pre;
}

.word {
  color: var(--ns-keyword);
  border-radius: 4px;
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
  grid-template-columns: repeat(auto-fill, minmax(168px, 1fr));
  margin: 0;
  padding: 12px 20px 16px;
  border-top: 1px solid var(--vp-c-divider);
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  line-height: 28px;
}

.pairs div {
  display: flex;
  gap: 12px;
}

.pairs dt {
  flex: 0 0 11ch;
  color: var(--vp-c-text-2);
}

.pairs dd {
  margin: 0;
  color: var(--vp-c-text-1);
}

@media (min-width: 640px) {
  .code {
    padding: 24px;
    font-size: 15px;
    line-height: 30px;
  }

  .line {
    min-height: 30px;
  }
}

@media (min-width: 960px) {
  .body {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 280px;
  }

  .code {
    min-height: 348px;
  }

  .pairs {
    display: block;
    padding: 24px;
    border-top: 0;
    border-left: 1px solid var(--vp-c-divider);
  }
}

@media (min-width: 1920px) {
  .body {
    grid-template-columns: minmax(0, 1fr) 320px;
  }

  .code {
    padding: 32px;
    font-size: 17px;
    line-height: 34px;
  }

  .line {
    min-height: 34px;
  }

  .pairs {
    padding: 32px;
    font-size: 15px;
    line-height: 32px;
  }
}

@media (min-width: 3000px) {
  .body {
    grid-template-columns: minmax(0, 1fr) 440px;
  }

  button {
    min-height: 56px;
    padding: 0 20px;
    font-size: 20px;
  }

  .code {
    padding: 44px;
    font-size: 25px;
    line-height: 50px;
  }

  .line {
    min-height: 50px;
  }

  .pairs {
    padding: 44px;
    font-size: 21px;
    line-height: 46px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .old,
  .new {
    transition: none;
  }
}
</style>
