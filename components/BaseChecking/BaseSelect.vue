<!-- components/base/BaseSelect.vue หรือ components/BaseChecking/BaseSelect.vue -->
<template>
  <div class="flex flex-col mb-4">
    <label v-if="label" class="mb-1 font-sarabun">
      {{ label }}
    </label>
    <select
      :value="modelValue"
      @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
      class="border border-gray-400 rounded-md p-2 text-black"
    >
      <option value="" disabled>{{ placeholder }}</option>
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: string | number
  label?: string
  options: { label: string; value: string | number }[]
  placeholder?: string
}>()

defineEmits<{
  (e: 'update:modelValue', value: string | number): void
}>()
</script>

<style scoped>
.font-sarabun { font-family: 'Sarabun', sans-serif; }
.text-m { font-size: 0.975rem; }
</style>