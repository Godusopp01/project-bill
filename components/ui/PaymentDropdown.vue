<template>
  <div class="relative w-full rounded-md shadow-md cursor-pointer">
    <button
      ref="trigger"
      class="flex items-center justify-between w-full h-[40.8px] border p-2 border-[#00000059] rounded-md"
      @click="toggleDropdown"
    >
      <div class="flex items-center gap-2 pl-1 flex-1">
        <img
          v-if="selected"
          :src="selected.iconUrl"
          alt="Payment Icon"
          class="w-7 h-7"
        />
        <span class="font-normal tracking-wide text-base text-[#64748B]">
          {{ selected ? selected.label : '--Select Payment--' }}
        </span>
      </div>

      <div class="flex items-center justify-center h-full w-13 rounded-md">
        <svg
          class="w-4 h-4 text-black transition-transform duration-300"
          :class="isOpen ? 'rotate-180' : ''"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="3"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </button>

    <div
      v-if="isOpen"
      ref="dropdown"
      class="absolute z-10 left-0 right-0 mt-1 bg-white border border-gray-300 rounded-b-lg shadow-lg overflow-hidden"
      :style="{ width: dropdownWidth + 'px' }"
    >
      <div
        v-for="option in options"
        :key="option.id"
        class="flex items-center gap-4 p-3 hover:bg-gray-100 transition-colors cursor-pointer"
        @click="select(option)"
      >
        <img :src="option.iconUrl" alt="Option Icon" class="w-7 h-7" />
        <span class="text-gray-800 font-normal">{{ option.label }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Option {
  id: number
  label: string
  iconUrl: string
}

const props = defineProps<{
  modelValue: Option | null
  options: Option[]
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: Option): void
}>()

const isOpen = ref(false)
const selected = ref<Option | null>(props.modelValue)
const trigger = ref<HTMLElement | null>(null)
const dropdown = ref<HTMLElement | null>(null)
const dropdownWidth = ref(0)

watch(
  () => props.modelValue,
  (val) => (selected.value = val)
)

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    nextTick(() => {
      if (trigger.value) {
        dropdownWidth.value = trigger.value.offsetWidth
      }
    })
  }
}

const select = (option: Option) => {
  selected.value = option
  emit('update:modelValue', option)
  isOpen.value = false
}


const handleClickOutside = (e: MouseEvent) => {
  if (trigger.value && !trigger.value.contains(e.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>