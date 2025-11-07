<template>
    <label :for="id" class="block text-sm font-semibold mb-1">{{ label }}</label>
    <div class="flex relative">
    <input
      :id="id"
      :type="showPassword ? 'text' : 'password'"
      :value ="modelValue"
      @input="onInput"
      :class="['w-full px-3 py-2 border border-gray-300 rounded bg-[#858181]/64 focus:outline-none']"
    />
    <button
        type="button"
        @click="togglePassword"
        class="absolute right-2 top-2 text-gray-600"
    >
        <EyeSlashIcon v-if="!showPassword" class="w-5 h-5 text-gray-500"/>
        <EyeIcon v-else class="w-5 h-5 text-gray-500"/>
      </button>
    <p v-if="error" class="text-red-500 text-sm mt-1">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'
import { EyeIcon } from '@heroicons/vue/24/solid'
import { EyeSlashIcon } from '@heroicons/vue/24/outline'

const password = ref('')
const showPassword = ref(false)

const togglePassword = () => {
  showPassword.value = !showPassword.value
}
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
