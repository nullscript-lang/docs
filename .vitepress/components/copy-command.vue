<script setup>
import { onBeforeUnmount, ref } from "vue";
import Icon from "./icon.vue";

const props = defineProps({ command: { type: String, required: true } });

const isCopied = ref(false);
let timer;

async function copy() {
  clearTimeout(timer);
  try {
    await navigator.clipboard.writeText(props.command);
    isCopied.value = true;
    timer = setTimeout(() => {
      isCopied.value = false;
    }, 2000);
  } catch {
    isCopied.value = false;
  }
}

onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div class="copy-command">
    <code>{{ command }}</code>
    <button
      type="button"
      :aria-label="isCopied ? 'Copied' : 'Copy install command'"
      @click="copy"
    >
      <Icon :name="isCopied ? 'check' : 'copy'" />
    </button>
  </div>
</template>

<style scoped>
.copy-command {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  max-width: 100%;
  box-sizing: border-box;
  height: 2.5rem;
  padding: 0 0.125rem 0 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.5rem;
  background: var(--vp-c-bg-elv);
}

code {
  min-width: 0;
  overflow-x: auto;
  font-family: var(--vp-font-family-mono);
  font-size: 0.875rem;
  white-space: nowrap;
}

button {
  display: grid;
  flex: none;
  place-items: center;
  width: 2.125rem;
  height: 2.125rem;
  border-radius: 0.375rem;
  color: var(--vp-c-text-2);
  transition:
    background-color 160ms var(--ns-ease),
    color 160ms var(--ns-ease);
}

button:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

@media (pointer: coarse), (max-width: 47.99rem) {
  .copy-command {
    height: 3rem;
  }

  button {
    width: 2.75rem;
    height: 2.75rem;
  }
}
</style>
