<template>
  <div class="flex items-center bg-[#E3DDDDAB] rounded-lg shadow-sm">
    <MagnifyingGlassIcon class="h-5 w-5 ml-3 text-gray-400" />
    <input 
      type="text" 
      :placeholder="placeholder"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      class="flex-1 bg-transparent outline-none p-2" 
    />
  </div>
</template>

<script setup>
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline'

defineProps({
  placeholder: {
    type: String,
    default: 'Search...'
  },
  modelValue: {
    type: String,
    default: ''
  }
})

defineEmits(['update:modelValue'])
</script>