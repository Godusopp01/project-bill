
<template>
  <div class="w-full h-40 sm:h-50 flex items-center justify-center animate-pulse">
    <div class="relative w-32 h-32 sm:w-40 sm:h-40">
   
      <div class="absolute inset-0 rounded-full bg-gray-200 border-8 border-gray-300"></div>
      <div class="absolute inset-0 rounded-full bg-transparent border-8 border-t-gray-400 animate-spin"></div>
    </div>
  </div>
</template>

<style scoped>
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.animate-spin {
  animation: spin 2s linear infinite;
}
</style>