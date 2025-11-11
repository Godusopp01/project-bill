<template>
  <div class="grid mt-3 gap-4">
    <div>
      <label v-if="label" :for="id" class="block text-m font-sarabun mb-1">
        {{ label }}
      </label>
      <input
        :id="id"
        :value="modelValue"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        :type="type"
        :placeholder="placeholder"
        class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  id?: string
  label?: string
  type?: string
  placeholder?: string
  modelValue: string | number
}>()

defineEmits(['update:modelValue'])
</script>

<style scoped>

</style>