<template>
  <div class="bg-[#F4EFEF] shadow-md shadow-black/25 rounded-lg p-4 w-full">
    <div>
      <h3 class="text-[#71717A] text-xs">{{ title }}</h3>
      <div class="flex items-end justify-between mt-1">
        <p class="text-xl font-bold text-[#18181B]">{{ value }} Bath</p>
        
        <div v-if="percent !== null && percent !== undefined" class="text-right text-xs text-green-500 font-semibold">
          +{{ percent }}% 
        </div>
      </div>
      
    </div>

  </div>
</template>

<script setup lang="ts">
defineProps({
    title: String,
    value:[String,Number],
    percent: [String, Number],
})
</script>