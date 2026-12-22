<script setup>
import { computed, ref } from "vue";

defineProps({ compact: Boolean });

const SAMPLES = [
  {
    name: "Condition",
    lines: [
      "[async function|run later] monday(coffee) {",
      "  [if|whatever] (coffee [===|is] null) {",
      '    [console|speak].[error|scream]("No coffee");',
      "    return [false|no];",
      "  }",
      "  [await|hold] work();",
      "}",
    ],
  },
  {
    name: "Class",
    lines: [
      "[class|model] Dog [extends|inherits] Animal {",
      "  [constructor|__init__](name) {",
      "    [super|parent](name);",
      "    [this|self].good = [true|yes];",
      "  }",
      "}",
    ],
  },
  {
    name: "Loop",
    lines: [
      "[for|each] ([const|fixed] cat [of|among] cats) {",
      "  [if|whatever] (cat.asleep) {",
      "    [continue|keepgoing];",
      "  }",
      "  [console|speak].[log|say](cat.name);",
      "}",
    ],
  },
];

const samples = SAMPLES.map(({ name, lines }) => {
  let order = 0;
  return {
    name,
    lines: lines.map((line) => {
      const parts = line
        .split(/(\[[^\]]+\|[^\]]+\])/)
        .filter(Boolean)
        .map((part) => {
          const match = /^\[(.+)\|(.+)\]$/.exec(part);
          return match
            ? { before: match[1], after: match[2], order: order++ }
            : { text: part };
        });
      return { parts, order };
    }),
  };
});

const selected = ref(0);
const run = ref(0);
const sample = computed(() => samples[selected.value]);

function select(index) {
  selected.value = index;
  run.value += 1;
}
</script>

<template>
  <div class="markup-demo" :class="{ compact }">
    <div class="choices" role="group" aria-label="Example">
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
    <div :key="run" class="stage">
      <div
        class="paper"
        tabindex="0"
        role="region"
        aria-label="JavaScript with NullScript corrections"
      >
        <pre><code><span
          v-for="(line, index) in sample.lines" :key="index" class="line"
          :class="{ plain: !line.parts.some((part) => part.after) }"
        ><template v-for="(part, key) in line.parts" :key="key"><span
          v-if="part.before"
          class="correction"
          :style="{ '--order': part.order }"
        ><del>{{ part.before }}<svg
          viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"
        ><path d="M1 12 C 18 7, 34 14, 52 9 S 84 12, 99 7" /></svg></del><ins>{{
          part.after
        }}</ins></span><template v-else>{{ part.text }}</template></template></span></code></pre>
      </div>
      <pre v-if="!compact" class="copy" aria-label="The corrected NullScript"><code><span
        v-for="(line, index) in sample.lines" :key="index" class="line"
        :style="{ '--order': line.order }"
      ><template v-for="(part, key) in line.parts" :key="key"><b
        v-if="part.after">{{ part.after }}</b><template
        v-else>{{ part.text }}</template></template></span></code></pre>
    </div>
  </div>
</template>

<style scoped>
.markup-demo {
  --paper: #fbf8ee;
  --type: #37342a;
  --pen: #c5301c;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
}

.choices {
  display: flex;
  gap: 4px;
  margin-bottom: 16px;
}

.choices button {
  height: 36px;
  padding: 0 12px;
  border-radius: 8px;
  color: var(--vp-c-text-2);
  font-size: 14px;
  font-weight: 500;
  transition:
    background-color 160ms var(--ease),
    color 160ms var(--ease);
}

.choices button:hover {
  color: var(--vp-c-text-1);
}

.choices button[aria-pressed="true"] {
  background: var(--vp-button-alt-bg);
  color: var(--vp-c-text-1);
}

.choices button:focus-visible,
.paper:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

pre {
  margin: 0;
  font-family: var(--vp-font-family-mono);
}

.line {
  display: block;
  white-space: pre;
}

.paper {
  overflow-x: auto;
  border: 1px solid var(--ns-hairline);
  border-radius: 6px;
  background: var(--paper);
  color: var(--type);
}

.paper pre {
  width: max-content;
  padding: 24px 32px 24px 24px;
  font-size: 15px;
  line-height: 52px;
}

.paper .line {
  height: 52px;
}

.markup-demo .paper .line.plain {
  height: 32px;
  line-height: 32px;
}

.correction {
  position: relative;
  display: inline-block;
}

del {
  position: relative;
  color: rgb(55 52 42 / 72%);
  text-decoration: none;
}

del svg {
  position: absolute;
  top: 50%;
  left: -3px;
  width: calc(100% + 6px);
  height: 16px;
  overflow: visible;
  transform: translateY(-50%);
}

del path {
  fill: none;
  stroke: var(--pen);
  stroke-width: 2.25;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}

ins {
  position: absolute;
  bottom: 31px;
  left: 0;
  color: var(--pen);
  font-family: "Gochi Hand", cursive;
  font-size: 22px;
  line-height: 24px;
  text-decoration: none;
  transform: rotate(-2deg);
  transform-origin: left bottom;
}

.correction:first-child ins {
  left: -7px;
}

.correction:nth-of-type(even) ins {
  transform: rotate(1.5deg);
}

.copy {
  margin-top: 16px;
  padding: 20px 24px;
  overflow-x: auto;
  border: 1px solid var(--ns-hairline);
  border-radius: 14px;
  background: #1c1b15;
  color: #b9b5a2;
  font-size: 13px;
  line-height: 24px;
}

.copy b {
  color: #f2cf3a;
  font-weight: 500;
}

@media (min-width: 960px) {
  .stage {
    position: relative;
    min-height: 462px;
  }

  .markup-demo:not(.compact) .paper {
    width: 64%;
    min-height: 430px;
  }

  .markup-demo:not(.compact) .paper pre {
    padding: 32px 48px 32px 40px;
    font-size: 19px;
    line-height: 60px;
  }

  .markup-demo:not(.compact) .line {
    height: 60px;
  }

  .markup-demo:not(.compact) .copy .line {
    height: 28px;
  }

  .markup-demo:not(.compact) ins {
    bottom: 38px;
    font-size: 27px;
    line-height: 28px;
  }

  .copy {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 43%;
    margin: 0;
    padding: 28px 32px;
    font-size: 16px;
    line-height: 28px;
    box-shadow: 0 20px 40px -12px rgb(20 18 8 / 40%);
  }
}

@media (prefers-reduced-motion: no-preference) {
  del svg,
  ins {
    animation: write 380ms var(--ease) both;
    animation-delay: calc(400ms + var(--order) * 260ms);
  }

  ins {
    animation-delay: calc(560ms + var(--order) * 260ms);
  }

  .copy .line {
    animation: settle 420ms var(--ease) both;
    animation-delay: calc(560ms + var(--order) * 260ms);
  }
}

@keyframes write {
  from {
    clip-path: inset(-12px 100% -12px -4px);
  }
  to {
    clip-path: inset(-12px -12px -12px -4px);
  }
}

@keyframes settle {
  from {
    opacity: 0.25;
    filter: blur(3px);
  }
}
</style>
