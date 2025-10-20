<template>
  <div class="flex items-center border rounded-md px-4 py-3 w-full max-w-sm bg-[#E3DDDDAB] border-none shadow-md shadow-black/25">
   
    <svg class="w-8 h-8 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"/>
    </svg>

    <input
      type="text"
      :placeholder="placeholder"
      v-model="query"
      @keyup.enter="onSearch"
      class="outline-none w-full text-sm text-black ml-2"
    >
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
    placeholder:{type:String,default:'Type in to Search'}
})  

const emit =defineEmits(['search'])

const query =ref('')

const onInput =() =>{
    emit('search',query.value)
}

const onSearch = ()=>{
    emit('search',query.value)
}
</script>

<style scoped>

</style>