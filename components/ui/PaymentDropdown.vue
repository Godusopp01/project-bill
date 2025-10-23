<template>
  <div class="relative w-full rounded-md   shadow-md cursor-pointer ">
    <button
      class="flex items-center justify-between w-full h-[40.8px] border p-2 border-[#00000059]  rounded-md"
      @click="toggleDropdown"
    >
      <div class="flex items-center gap-2 pl-1 flex-1">
        <img
         v-if="selected"
          :src="selected.iconUrl"
          alt="Payment Icon"
          class="w-7 h-7"
        />
        <span class=" font-normal tracking-wide text-base text-[#64748B]">
          {{ selected ? selected.label : '--Select Payment--' }}
        </span>
      </div>

      <div
        class="flex items-center justify-center h-full w-13  rounded-md"
      >
        <svg
          class="w-4 h-4 text-black transition-transform duration-300"
          :class="isOpen ? 'rotate-180' : ''"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="3"
            d="M19 9l-7 7-7-7"
          ></path>
        </svg>
      </div>
    </button>

    <div
      v-if="isOpen"
      class="absolute z-10 w-80 bg-white border border-gray-300 rounded-b-lg overflow-hidden"
    >
      <div
        v-for="option in options"
        :key="option.id"
        class="flex items-center gap-4 p-3 hover:bg-gray-100 transition-colors"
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

watch(
  () => props.modelValue,
  (val) => (selected.value = val)
)

const toggleDropdown = () => (isOpen.value = !isOpen.value)

const select = (option: Option) => {
  selected.value = option
  emit('update:modelValue', option)
  isOpen.value = false
}
</script>

