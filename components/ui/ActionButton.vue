
<template>
  <button
  @click="emit('click')"
    :class="[
      'flex items-center justify-center gap-2 px-4 py-2 rounded-md transition-all duration-200',
      variant === 'edit'
        ? 'bg-[#519BDD] text-white hover:bg-[#4281b7] px-16'
        : variant === 'cancel'
        ? 'bg-[#E7EAEE] text-[#64748B] hover:bg-[#cfd2d7]'
        : variant === 'delete'
        ? 'bg-[#FF0105] text-white hover:bg-[#e0090c] md:px-8'
        : variant ==='add' 
        ? 'bg-[#519BDD] px-6 py-1.5 rounded-md text-white'
        : 'bg-gray-200 text-black'
    ]"
  >
   
    <slot name="icon" />

    <span>{{ label }}</span>
  </button>
</template>


<script setup lang="ts">
defineProps<{
  label: string
  variant?: 'create' | 'cancel' | 'delete' | 'edit' |'add'
  icon?:string
}>()

const emit =defineEmits(['click'])


</script>
