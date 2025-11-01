<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="buttonClasses"
    class="px-6 py-2 rounded-md font-semibold flex items-center justify-center gap-2 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2"
  >
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps({
  type: {
    type: String as () => 'button' | 'submit' | 'reset',
    default: 'button'
  },

  variant: {
    type: String as () => 'primary' | 'secondary',
    default: 'primary'
  },

  disabled: {
    type: Boolean,
    default: false
  }
});


const buttonClasses = computed(() => {
  const classes = [];

  
  if (props.variant === 'primary') {
    classes.push('bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-500');
  } else if (props.variant === 'secondary') {
    classes.push('bg-gray-100 text-gray-700 hover:bg-gray-200 focus:ring-gray-400');
  }


  if (props.disabled) {
    classes.push('opacity-50 cursor-not-allowed');
  }

  return classes;
});
</script>