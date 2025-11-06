<template>
  <div class="bg-white p-4 rounded-lg shadow-md flex items-center gap-4">
    <span 
      class="h-3 w-3 rounded-full flex-shrink-0"
      :class="item.statusColor"
    ></span>
    <div class="flex-grow">
      <p class="font-semibold text-gray-800">{{ item.category }}</p>
      <p class="text-xs text-gray-500">Due {{ item.dueDate }}</p>
    </div>
    <p class="font-semibold text-gray-700">{{ item.price }}</p>
    
    <button 
      @click="emit('view-detail', item)"
      class="px-4 py-1 bg-gray-200 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-300"
    >
      VIEW
    </button>
  </div>
</template>

<script setup lang="ts">
type CustomerUser = {
  id: number
  category: string
  dueDate: string
  price: string
  statusColor: string
}

defineProps<{
  item: CustomerUser
}>()

const emit = defineEmits<{
  (e: 'view-detail', item: CustomerUser): void
}>()
</script>