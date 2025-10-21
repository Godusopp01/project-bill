<template>
  <button @click="$emit('click')"  class="flex items-center rounded  transition">
  
    <svg width="45" height="45" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 12H19M5 12L11 6M5 12L11 18" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    
  </button>
</template>

<script setup lang="ts">
const emits =defineEmits<{
    (e:'click'):void
}>()
</script>

<style scoped>

</style>