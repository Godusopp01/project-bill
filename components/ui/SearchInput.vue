<template>
  <!-- ต้องมี relative ที่นี่ -->
  <div class="relative w-full max-w-sm">
    <!-- Input Box -->
    <div class="flex items-center border rounded-md px-4 py-3 bg-[#E3DDDDAB] border-none shadow-md shadow-black/25">
      <svg class="w-8 h-8 text-gray-500 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"/>
      </svg>

      <input
        type="text"
        :placeholder="placeholder"
        :value="localValue"
        @input="handleInput"
        @focus="showDropdown = true"
        @blur="onBlur"
        class="outline-none w-full text-sm text-black bg-transparent"
        ref="inputRef"
      >

      <button v-if="localValue" @click="clear" class="ml-2 text-gray-500 hover:text-gray-700">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>

    <!-- Dropdown -->
    <div
      v-if="showDropdown && suggestions.length"
      class="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto"
    >
      <div
        v-for="(item, index) in suggestions"
        :key="props.getKey?.(item) ?? item.id ?? index"
      >
        <slot name="suggestion" :item="item" :index="index" :select="() => selectItem(item)">
          <button
            @mousedown.prevent="selectItem(item)"
            class="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-gray-700"
          >
            {{ getLabel(item) }}
          </button>
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, toRef, nextTick, unref, watch } from 'vue'

const props = defineProps<{
  placeholder?: string
  modelValue: string
  items: any[]
  getLabel: (item: any) => string
  getKey?: (item: any) => string | number
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'select', item: any): void
  (e: 'clear'): void  
  (e: 'input',value:string):void
}>()

const inputRef = ref<HTMLInputElement | null>(null)
const showDropdown = ref(false)

const localValue = ref(props.modelValue)


watch(() => props.modelValue, (val) => {
  localValue.value = val
})

const handleInput = (e: Event) => {
  const value = (e.target as HTMLInputElement).value
  localValue.value = value
  emit('update:modelValue', value)
  emit('input', value) 
  showDropdown.value = true
}

const modelValue = toRef(props, 'modelValue')
const items = toRef(props, 'items')
const getLabel = (item: any) => unref(props.getLabel)(item)

const suggestions = computed(() => {
  const q = modelValue.value.toLowerCase().trim()
  if (!q) return []

  return props.items
    .filter(item => getLabel(item).toLowerCase().includes(q))
    .slice(0, 8)
})

const selectItem = (item: any) => {
  const label = props.getLabel(item)
  localValue.value = label
  emit('update:modelValue', label)
  emit('select', item) 
  showDropdown.value = false
  nextTick(() => inputRef.value?.blur())
}

const clear = () => {
  emit('update:modelValue', '')
  emit('clear')
  showDropdown.value = false
  emit('input', '')
  nextTick(() => inputRef.value?.focus())
}

const onBlur = () => {
  setTimeout(() => {
    if (!inputRef.value?.matches(':focus')) {
      showDropdown.value = false
    }
  }, 200)
}
</script>