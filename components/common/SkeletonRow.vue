<template>
  <div
    class="grid gap-0 animate-pulse"
    :class="gridCols"
  >
    <div
      v-for="n in colCount"
      :key="n"
      class="p-2 sm:p-3 flex justify-center items-center"
    >
      <div class="h-4 bg-gray-200 rounded-full w-full max-w-xs"></div>
    </div>
    <div v-if="icon" class="p-1 flex justify-center items-center">
      <div class="h-8 w-8 bg-gray-200 rounded"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  colCount: number;
  gridCols: string;
  icon:boolean 
}>();

</script>

<style scoped>
@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

.animate-pulse > div > div {
  background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}
</style>