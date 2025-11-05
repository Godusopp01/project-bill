<template>
    <div class="grid grid-cols-2 mt-3 gap-4">
      <!-- Type -->
      <div>
        <input
          id="id"
          type="text"
          placeholder="Input Here"
          class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-full"
        />
      </div>
      <!-- Date -->
      <div>
        <label for="date" class="block text-m font-sarabun mb-1">DATE</label>
        <input
          id="date"
          type="date"
          class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-full"
        />
      </div>
      <!-- Customer -->
      <div class="mt-4">
      <label class="block text-m font-sarabun mb-1">Customer</label>
      <select class="w-full px-3 py-2 border border-black/30 rounded text-black">
        <option value="">-- Select --</option>
        <option value="customer1">Customer 1</option>
        <option value="customer2">Customer 2</option>
      </select>
      </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{ 
  form: { type: string; date: string; customer: string }, 
  customers: { label: string; value: string }[] 
}>()

</script>