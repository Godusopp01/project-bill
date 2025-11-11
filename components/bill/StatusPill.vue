<!-- components/bill/StatusPill.vue -->
<template>
  <span class="w-fit py-1 px-4 sm:px-6 rounded-md text-sm sm:text-base"
        :class="colorClass">
    {{ text }}
  </span>
</template>

<script setup lang="ts">
defineProps<{
  text: string
  colorClass: string
}>()
</script>