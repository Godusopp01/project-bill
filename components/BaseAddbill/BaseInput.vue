<template>
    <div class="grid mt-3 gap-4">
      <div>
        <input
          :id="id"
          v-model="localValue"
          :type="type || 'text'"
          :placeholder="placeholder || 'Input here'"
          class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-full"
        />
      </div>
    </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps({
  id: { type: String, default: 'input-field'},
  type: { type: String, default: 'text'},
  placeholder: { type: String, default: 'Enter something...' },
  apiUrl: { type: String, required: false },
  modelValue: { type: String, default: '' }
})

const emits = defineEmits(['update:modelValue'])
const localValue = ref(props.modelValue)

watch(localValue, (val) => emits('update:modelValue', val))
watch(() => props.modelValue, (val) => {
  if (val !== localValue.value) localValue.value = val
})
</script>