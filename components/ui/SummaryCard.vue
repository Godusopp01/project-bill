<template>
  <div 
  class="bg-[#F4EFEF] shadow-md shadow-black/25 rounded-lg p-4  w-full cursor-pointer"  @click="handleClick"
  >

    <h3 class="text-[#71717A] text-xs ">{{ title }}</h3>


    <div 
    class="flex-1 flex items-center justify-center flex-col py-4"
    :style="{ color: color }"
    >
      <div>
        <p class="text-6xl font-bold">{{ count }}</p>
      </div>
      
      <div>
        <h1 class="text-2xl font-bold mt-2">BILLS</h1>
      </div>
      
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  title: String,
  count: [String, Number],
  color:String
})
const emit = defineEmits(['click'])

const handleClick =()=>{
  emit('click')
}
</script>
