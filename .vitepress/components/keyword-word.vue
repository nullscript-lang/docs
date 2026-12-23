<script setup>
import { computed } from "vue";
import { resemblance } from "./resemblance.js";

const props = defineProps({
  javascript: { type: String, required: true },
  nullscript: { type: String, required: true },
});

const parts = computed(() => resemblance(props.javascript, props.nullscript));
</script>

<template>
  <span class="keyword-word"
    ><i>{{ parts.addedStart }}</i
    >{{ parts.shared }}<i>{{ parts.addedEnd }}</i></span
  >
</template>

<style scoped>
.keyword-word {
  color: var(--ns-keyword);
}

i {
  color: var(--ns-added);
  font-style: normal;
}
</style>
