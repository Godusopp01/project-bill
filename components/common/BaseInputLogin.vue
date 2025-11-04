<template>
  <div>
    <label :for="id" class="block text-sm font-semibold mb-1">{{ label }}</label>
    <input
      :id="id"
      :type="type"
      :value ="modelValue"
      @input="onInput"
      :class="['w-full px-3 py-2 border border-gray-300 rounded bg-[#858181]/64 focus:outline-none']"
    />
    <p v-if="error" class="text-red-500 text-sm mt-1">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'

const props = defineProps<{
  id: string
  label: string
  type?: string
  modelValue: string
  error?: string
}>()

const emits = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'input'): void
}>()

const onInput = (e: Event) => {
  const target = e.target as HTMLInputElement
  emits('update:modelValue', target.value)
  emits('input')
}
</script>
