<template>
  <div>
    <label :for="id" class="block text-sm font-medium text-gray-700 mb-1">{{ label }}</label>
    <div class="relative">
      <span v-if="$slots.leadingIcon" class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
        <slot name="leadingIcon"></slot>
      </span>

      <input
        :value="modelValue"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        :type="type"
        :id="id"
        :placeholder="placeholder"
        :class="[
          'w-full py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-1',
          $slots.leadingIcon ? 'pl-10 pr-10' : 'px-3',
          error ? 'border-red-500 text-red-600 placeholder-red-400 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
        ]"
      />

      <span v-if="error" class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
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
  type: { type: String, default: 'text' },
  placeholder: { type: String, default: '' },
  error: { type: String, default: '' }
});

defineEmits(['update:modelValue']);
</script>