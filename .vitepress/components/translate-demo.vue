<script setup>
import { computed, ref } from "vue";

const LINES = [
  [["run later", "async function"], " monday(coffee) {"],
  ["  ", ["whatever", "if"], " (coffee ", ["is", "==="], " null) {"],
  ["    ", ["speak", "console"], ".", ["scream", "error"], '("No coffee");'],
  ["    return ", ["no", "false"], ";"],
  ["  }"],
  ["  ", ["hold", "await"], " work();"],
  ["  return ", ["yes", "true"], ";"],
  ["}"],
];

let position = 0;
const lines = LINES.map((line) =>
  line.map((part) =>
    typeof part === "string"
      ? { text: part }
      : { from: part[0], to: part[1], position: position++ },
  ),
);
const total = position;

const translated = ref(0);
const filled = computed(() => `${(translated.value / total) * 100}%`);
const language = computed(() => {
  if (translated.value === 0) return "NullScript";
  return translated.value === total ? "JavaScript" : "Somewhere in between";
});
</script>

<template>
  <div class="translate-demo">
    <pre class="sheet"><code><span
      v-for="(line, index) in lines" :key="index" class="line"
    ><template v-for="(part, key) in line" :key="key"><span
      v-if="part.from"
      class="word"
      :class="{ plain: part.position < translated }"
    >{{ part.position < translated ? part.to : part.from }}</span><template
      v-else
    >{{ part.text }}</template></template>
</span></code></pre>
    <div class="readout">
      <label for="translate-demo">{{ language }}</label>
      <output for="translate-demo"
        >{{ translated }} of {{ total }} words translated</output
      >
    </div>
    <input
      id="translate-demo"
      v-model.number="translated"
      type="range"
      min="0"
      :max="total"
      step="1"
      :style="{ '--filled': filled }"
      :aria-valuetext="`${translated} of ${total} words translated`"
    />
  </div>
</template>

<style scoped>
.translate-demo {
  width: 100%;
  max-width: 480px;
  text-align: left;
}

.sheet {
  margin: 0;
  padding: 24px;
  overflow-x: auto;
  border: 1px solid var(--ns-hairline);
  border-radius: 14px;
  background: #fbf8ec;
  color: #24210f;
  font-family: var(--vp-font-family-mono);
  font-size: 14px;
  line-height: 28px;
}

.line {
  display: block;
  min-height: 28px;
  white-space: pre;
}

.word {
  padding: 3px 1px;
  margin: 0 -1px;
  border-radius: 4px;
  background: #f2cf3a;
  transition: background-color 160ms cubic-bezier(0.22, 1, 0.36, 1);
}

.word.plain {
  background: #ece6d0;
}

.readout {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-top: 20px;
  font-size: 14px;
  line-height: 20px;
}

.readout label {
  color: var(--vp-c-text-1);
}

.readout output {
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
}

input {
  display: block;
  width: 100%;
  height: 24px;
  margin: 8px 0 0;
  appearance: none;
  background: transparent;
  cursor: pointer;
}

input::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 2px;
  background: linear-gradient(
    to right,
    var(--ns-accent) var(--filled),
    var(--ns-track) var(--filled)
  );
}

input::-moz-range-track {
  height: 4px;
  border-radius: 2px;
  background: var(--ns-track);
}

input::-moz-range-progress {
  height: 4px;
  border-radius: 2px;
  background: var(--ns-accent);
}

input::-webkit-slider-thumb {
  width: 20px;
  height: 20px;
  margin-top: -8px;
  appearance: none;
  border: 0;
  border-radius: 50%;
  background: var(--ns-accent);
}

input::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border: 0;
  border-radius: 50%;
  background: var(--ns-accent);
}

input:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 4px;
  border-radius: 4px;
}

@media (max-width: 480px) {
  .sheet {
    padding: 16px;
    font-size: 12px;
    line-height: 24px;
  }
}
</style>
