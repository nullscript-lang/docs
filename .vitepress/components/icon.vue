<script setup>
defineProps({
  name: { type: String, required: true },
  size: { type: String, default: "1.125rem" },
});
</script>

<template>
  <svg
    :style="{ width: size, height: size }"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path v-if="name === 'arrow-right'" d="M4.5 12h15M13.5 6l6 6-6 6" />
    <path v-else-if="name === 'arrow-up'" d="M12 19.5v-15M6 10.5l6-6 6 6" />
    <path v-else-if="name === 'plus'" d="M12 5.5v13M5.5 12h13" />
    <path v-else-if="name === 'check'" d="M5 12.8l4.4 4.4L19 7.5" />
    <template v-else-if="name === 'copy'">
      <rect
        x="8.5"
        y="8.5"
        width="12"
        height="12"
        rx="3.5"
        fill="currentColor"
        fill-opacity="0.16"
      />
      <path
        d="M5.6 15.3A2.6 2.6 0 0 1 3.5 12.8V7A3.5 3.5 0 0 1 7 3.5h5.8a2.6 2.6 0 0 1 2.5 2.1"
      />
    </template>
  </svg>
</template>

<style scoped>
svg {
  flex: none;
}
</style>
