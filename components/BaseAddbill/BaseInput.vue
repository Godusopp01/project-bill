<template>
    <div class="grid mt-3 gap-4">
      <div>
        <input
          :id="id"
          v-model="inputValue"
          :type="type || 'text'"
          :placeholder="placeholder || 'Input here'"
          class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-full"
        />
      </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import axios from '~/plugins/axios'

const props = defineProps({
  id: { type: String, default: 'input-field'},
  type: { type: String, default: 'text'},
  placeholder: { type: String, default: 'Enter something...' },
  apiUrl: { type: String, required: false },
  inputValue: { type: String, default: '' },
})
const emits = defineEmits(['update:modelValue','submit'])
const inputValue = ref('')

watch(inputValue, (val) => emits('update:modelValue',val))

</script>