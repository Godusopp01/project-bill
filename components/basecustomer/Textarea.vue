<template>
  <div>
    <label :for="id" class="block text-sm font-medium text-gray-700 mb-1">{{ label }}</label>
    <div class="relative">
      <textarea
        :value="modelValue"
        @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
        :id="id"
        :rows="rows"
        :placeholder="placeholder"
        :class="[
          'w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500',
          error ? 'border-red-500 text-red-600 placeholder-red-400 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
        ]"
      ></textarea>
      <span v-if="error" class="absolute top-3 right-0 flex items-center pr-3 pointer-events-none">
        <XMarkIcon class="h-6 w-6 text-red-500 stroke-2" />
      </span>
    </div>
    <p v-if="error" class="mt-1 text-xs text-red-600">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { XMarkIcon } from '@heroicons/vue/24/outline';

defineProps({
  modelValue: { type: String, required: true },
  label: { type: String, required: true },
  id: { type: String, required: true },
  rows: { type: Number, default: 4 },
  placeholder: { type: String, default: '' },
  error: { type: String, default: '' }
});

defineEmits(['update:modelValue']);
</script>