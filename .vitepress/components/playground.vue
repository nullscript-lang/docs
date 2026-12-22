<template>
  <div class="playground-container">
    <div class="input-section">
      <h3>NullScript</h3>
      <textarea
        v-model="nullScriptCode"
        @input="debouncedTranspile"
        placeholder="NullScript code"
        aria-label="NullScript code"
        spellcheck="false"
        class="code-input"
      ></textarea>
      <div class="button-group">
        <button
          @click="transpile"
          :disabled="isInputEmpty"
          class="btn btn-secondary"
        >
          Compile
        </button>
        <button
          @click="isRunning ? stop() : runCode()"
          :disabled="isInputEmpty"
          class="btn btn-primary"
        >
          {{ isRunning ? "Stop" : "Run" }}
        </button>
        <button
          @click="clearAll"
          :disabled="isInputEmpty"
          class="btn btn-secondary"
        >
          Clear
        </button>
        <button
          @click="copyJavaScript"
          :disabled="!javascriptCode"
          class="btn btn-secondary"
        >
          Copy JavaScript
        </button>
      </div>
    </div>

    <div class="output-container">
      <div class="output-panel">
        <h3>JavaScript</h3>
        <div class="code-output">{{
          javascriptCode || "JavaScript appears here"
        }}</div>
      </div>

      <div class="output-panel">
        <h3>Output</h3>
        <div class="console-output" role="log">
          <div v-if="consoleLines.length === 0">
            Output appears here
          </div>
          <div
            v-for="(line, index) in consoleLines"
            :key="index"
            :class="line.level"
          >
            {{ line.text }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { loadCompiler } from "../playground/compiler.js";

const TIME_LIMIT = 10_000;
const OUTPUT_LIMIT = 1_000;

const nullScriptCode = ref(`func greet(name) {
  return \`Hello, \${name}\`;
}

foreach (constant name outof ["Ada", "Linus"]) {
  terminal.log(greet(name));
}`);

const javascriptCode = ref("");
const consoleLines = ref([]);
const problems = ref([]);
const isRunning = ref(false);
const isInputEmpty = computed(() => !nullScriptCode.value.trim());

let worker;
let runTimeout;
let transpileTimeout;

function show(level, text) {
  consoleLines.value = [{ level, text }];
}

async function transpile() {
  clearTimeout(transpileTimeout);
  const source = nullScriptCode.value;
  if (isInputEmpty.value) {
    javascriptCode.value = "";
    problems.value = [];
    consoleLines.value = [];
    return false;
  }

  try {
    const compile = await loadCompiler();
    const { code, diagnostics } = compile(source);
    if (source !== nullScriptCode.value) {
      return false;
    }
    javascriptCode.value = code ?? "";
    problems.value = diagnostics.map(
      ({ severity, line, column, message, help }) => ({
        level: severity,
        text: [`Line ${line}, column ${column}: ${message}`, help]
          .filter(Boolean)
          .join("\n"),
      }),
    );
    consoleLines.value = problems.value;
    if (code === null) {
      return false;
    }
    if (diagnostics.length === 0) {
      show("success", "Compiled. Select Run to see the output.");
    }
    return true;
  } catch (error) {
    javascriptCode.value = "";
    show("error", `${error.message}`);
    return false;
  }
}

function stop() {
  clearTimeout(runTimeout);
  worker?.terminate();
  worker = undefined;
  isRunning.value = false;
}

async function runCode() {
  stop();
  if (!(await transpile())) return;

  consoleLines.value = [...problems.value];
  isRunning.value = true;
  worker = new Worker(new URL("../playground/runner.js", import.meta.url), {
    type: "module",
  });
  worker.onmessage = ({ data }) => {
    if (data.type === "output") {
      consoleLines.value.push({ level: data.level, text: data.text });
      if (consoleLines.value.length >= OUTPUT_LIMIT) {
        stop();
        consoleLines.value.push({
          level: "warning",
          text: `Stopped after ${OUTPUT_LIMIT} lines of output`,
        });
      }
      return;
    }
    isRunning.value = false;
    if (consoleLines.value.length === problems.value.length) {
      consoleLines.value.push({
        level: "success",
        text: "Finished without output",
      });
    }
  };
  worker.onerror = (event) => {
    stop();
    show("error", `${event.message || "The code could not be started"}`);
  };
  runTimeout = setTimeout(() => {
    const wasRunning = isRunning.value;
    stop();
    if (wasRunning) {
      consoleLines.value.push({
        level: "warning",
        text: `Stopped after ${TIME_LIMIT / 1000} seconds`,
      });
    }
  }, TIME_LIMIT);
  worker.postMessage(javascriptCode.value);
}

function clearAll() {
  stop();
  clearTimeout(transpileTimeout);
  nullScriptCode.value = "";
  javascriptCode.value = "";
  consoleLines.value = [];
}

async function copyJavaScript() {
  try {
    await navigator.clipboard.writeText(javascriptCode.value);
    show("success", "JavaScript copied");
  } catch {
    show("error", "Copying failed. Select the code and copy it yourself.");
  }
}

function debouncedTranspile() {
  clearTimeout(transpileTimeout);
  transpileTimeout = setTimeout(transpile, 300);
}

onMounted(transpile);
onBeforeUnmount(() => {
  stop();
  clearTimeout(transpileTimeout);
});
</script>

<style scoped>
.playground-container {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 24px;
  margin: 24px 0;
}

.output-container {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 24px;
}

h3 {
  margin: 0 0 8px;
  font-size: 14px;
  line-height: 20px;
}

.code-input,
.code-output,
.console-output {
  box-sizing: border-box;
  width: 100%;
  padding: 16px;
  overflow: auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-code-block-bg);
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 14px;
  line-height: 24px;
  white-space: pre-wrap;
}

.code-input {
  display: block;
  white-space: pre;
  height: 280px;
  resize: vertical;
}

.code-input:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.code-output,
.console-output {
  min-height: 120px;
  max-height: 320px;
}

.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.code-output {
  white-space: pre;
}

.btn {
  height: 40px;
  padding: 0 16px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  transition: background-color 160ms cubic-bezier(0.22, 1, 0.36, 1);
}

.btn-primary {
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
}

.btn-primary:hover {
  background: var(--vp-button-brand-hover-bg);
}

.btn-secondary {
  background: var(--vp-button-alt-bg);
  color: var(--vp-c-text-1);
}

.btn-secondary:hover {
  background: var(--vp-button-alt-hover-bg);
}

.btn:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.success {
  color: var(--vp-c-text-2);
}

.error {
  color: var(--vp-c-danger-1);
}

.warning {
  color: var(--vp-c-warning-1);
}

@media (min-width: 1280px) {
  .playground-container {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: stretch;
  }

  .input-section {
    display: flex;
    flex-direction: column;
  }

  .code-input {
    flex: 1;
    min-height: 440px;
  }

  .output-container {
    grid-template-rows: minmax(0, 1fr) auto;
  }

  .output-panel {
    display: flex;
    flex-direction: column;
  }

  .code-output {
    flex: 1;
    max-height: none;
  }

  .console-output {
    min-height: 140px;
  }
}

@media (min-width: 1920px) {
  .code-input,
  .code-output,
  .console-output {
    font-size: 16px;
    line-height: 28px;
  }
}

@media (min-width: 3000px) {
  h3,
  .btn {
    font-size: 20px;
  }

  .btn {
    height: 56px;
    padding: 0 24px;
  }

  .code-input,
  .code-output,
  .console-output {
    font-size: 22px;
    line-height: 38px;
  }

  .code-input {
    min-height: 720px;
  }
}
</style>
