<template>
  <div class="flex items-center p-4 py-2 bg-[#f5efe4] rounded-lg shadow-sm border border-gray-300">
    <div class="w-1/12 text-blue-500 font-bold">{{ customer.id }}</div>
    <div class="w-3/12">{{ customer.firstname }} {{ customer.lastname }}</div>
    <div class="w-2/12">{{ customer.phone }}</div>
    <div class="w-3/12">{{ customer.email }}</div>

    <div class="w-3/12 flex justify-center items-center gap-3">
      <NuxtLink :to="`/customers/edit/${customer.id}`">
        <button class="bg-gray-400 text-black-500 px-4 py-1 rounded-md text-sm font-medium hover:bg-gray-300">
          Detail
        </button>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">

defineProps({
  customer: {
    type: Object as () => any, 
    required: true
  }
});
</script>