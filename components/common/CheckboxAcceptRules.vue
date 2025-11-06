<template>
  <label class="flex items-center space-x-2 cursor-pointer select-none">
    <input
      :id="id"
      type="checkbox"
      class="appearance-none w-4 h-4 border border-gray-400 rounded-sm checked:bg-blue-500 checked:border-blue-500 focus:ring-2 focus:ring-blue-300"
      v-model="checked"
    />
    <span class="text-sm">{{ label }}</span>
  </label>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: boolean
  label?: string
  id: string
}>()

const emit = defineEmits(['update:modelValue'])
const checked = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})
</script>
