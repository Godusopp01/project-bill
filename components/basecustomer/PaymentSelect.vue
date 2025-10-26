<template>
  <div class="relative w-full">
    
    <label v-if="label" :for="id" class="block text-sm font-medium text-gray-700 mb-1">
      {{ label }}
    </label>

    <button
      :id="id"
      type="button" 
      class="flex items-center justify-between w-full h-11 bg-[#8581816B] rounded-lg overflow-hidden shadow-md"
      :class="{ 'border border-red-500': error }" 
      @click="toggleDropdown"
    >
      <div class="flex items-center gap-3 pl-3 flex-1">
        <template v-if="modelValue">
          <img :src="modelValue.iconUrl" alt="Payment Icon" class="w-7 h-7" />
          <span class="text-black text-lg font-normal tracking-wide">
            {{ modelValue.label }}
          </span>
        </template>
        <template v-else>
          <span class="text-gray-500 text-lg font-normal tracking-wide">{{ placeholder }}</span>
        </template>
      </div>

      <div class="flex items-center justify-center h-full w-14 bg-[#494646]">
        <svg
          class="w-6 h-6 text-white transition-transform duration-300"
          :class="{ 'rotate-180': isOpen }"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </button>

    <transition
      enter-active-class="transition ease-out duration-100"
      enter-from-class="transform opacity-0 scale-95"
      enter-to-class="transform opacity-100 scale-100"
      leave-active-class="transition ease-in duration-75"
      leave-from-class="transform opacity-100 scale-100"
      leave-to-class="transform opacity-0 scale-95"
    >
      <div
        v-if="isOpen"
        class="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-b-lg overflow-hidden shadow-lg"
      >
        <div
          v-for="option in options"
          :key="option.id"
          class="flex items-center gap-4 p-3 hover:bg-gray-100 transition-colors cursor-pointer"
          @click="selectOption(option)"
        >
          <img :src="option.iconUrl" alt="Option Icon" class="w-7 h-7" />
          <span class="text-gray-800 font-normal">{{ option.label }}</span>
        </div>
      </div>
    </transition>


    <p v-if="error" class="mt-1 text-xs text-red-600">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { PropType } from 'vue';

interface PaymentOption {
  id: number | string;
  label: string;
  iconUrl: string;
}

const props = defineProps({
  modelValue: {
    type: Object as PropType<PaymentOption | null>,
    default: null
  },
  options: {
    type: Array as PropType<PaymentOption[]>,
    required: true
  },
  placeholder: {
    type: String,
    default: 'Select Payment'
  },
 
  label: {
    type: String,
    default: ''
  },
  id: {
    type: String,
    default: undefined
  },
  error: {
    type: String,
    default: ''
  }

});

const emit = defineEmits(['update:modelValue']);

const isOpen = ref(false);

function toggleDropdown() {
  isOpen.value = !isOpen.value;
}

function selectOption(option: PaymentOption) {
  emit('update:modelValue', option);
  isOpen.value = false;
}
</script>