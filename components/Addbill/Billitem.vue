<template>
    <div class="mt-6">
        <div class="flex justify-between item-center mb-3">
            <div class="flex gap-35 font-sarabun text-gray-800">
                <span>Name</span>
                <span>Price</span>
                <span>Amount</span>
            </div>

            <div class="flex items-center gap-2 text-gray-500 text-sm">
                <span>{{ items.length }}/30</span>
                <button 
                    @click="addItem" 
                    :disabled="item.length >= 5" 
                    class="bg-blue-500 hover:bg-blue-600 text-black text-sm px-3 py-1 rounded disabled:opacity-50"
                    >
                    +
                </button>
            </div>
        </div>
        <hr class="mb-3"></hr>
        <div class="flex gap-2 items-center mb-2" 
            v-for="(item, index) in items"
            :key="index"
            >
            <input
              v-model="item.name"
              type="text"
              placeholder="Input item"
              class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-1/3"
            />
            <input
              v-model="item.price"
              type="text"
              placeholder="input"
              class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-1/3"
            />
            <input
              v-model="item.total"
              type="text"
              placeholder="input"
              class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-1/3"
            />
            <button
              @click="removeItem(index)"
              class="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white text-m px-3 py-1 rounded">
              <TrashIcon class="w-4 h-4"/>
               Delete
            </button>
        </div>
    </div>
</template>
<script setup ="ts">
import { ref } from 'vue'

// interface Item {
//   name: string
//   price: number
//   total: number
//   amount: number
// }
// const items = ref<Item[]>([])

// const addItem = () => {
//   if (items.value.length < 5) {
//     items.value.push({ name: '', price: 0, total: 0, amount: 0})
//   }
//   const removeItem = (index: number) => {
//   items.value.splice(index, 1)
// }
// }
</script>