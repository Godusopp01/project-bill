
<template>
  <button
  @click="emit('click')"
    :class="[
      'flex items-center justify-center gap-2 px-4 py-2 rounded-md transition-all duration-200',
      variant === 'edit'
        ? 'bg-[#519BDD] text-white hover:bg-[#4281b7] md:px-6'
        : variant === 'cancel'
        ? 'bg-[#E7EAEE] text-[#64748B] hover:bg-[#cfd2d7] md:px-6'
        : variant === 'delete'
        ? 'bg-[#FF0105] text-white hover:bg-[#e0090c] md:px-1'
        : variant ==='add' 
        ? 'bg-[#519BDD] px-6 py-1.5 rounded-md text-white'
        : variant ==='reject' 
        ? 'bg-[#FF0105] text-white hover:bg-[#e0090c] md:px-6'
        : variant ==='checking' 
        ? 'bg-[#22C55E] text-white hover:bg-[#3aa562] md:px-12'
        : variant ==='create' 
        ? 'bg-[#519BDD] text-white hover:bg-[#4281b7] md:px-12'
        : variant ==='saveDraft' 
        ? 'bg-[#C8C4C4] text-[#595757] hover:bg-[#827d7d] md:px-6'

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
  variant?: 'create' | 'cancel' | 'delete' | 'edit' |'add' | 'reject' | 'checking' |'saveDraft'
  icon?:string
}>()

const emit =defineEmits(['click'])


</script>
