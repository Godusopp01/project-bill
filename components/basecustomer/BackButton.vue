<template>
  <button 
    @click="$emit('click')"
    class="rounded-full hover:bg-gray-200 flex items-center justify-center p-2 transition-colors"
  >
    <ArrowLeftIcon class="h-6 w-6 text-gray-700" />
  </button>
</template>

<script setup>
import { ArrowLeftIcon } from '@heroicons/vue/24/outline'

defineEmits(['click'])
</script>