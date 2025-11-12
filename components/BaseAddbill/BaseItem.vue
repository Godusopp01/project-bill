<template>
  <div class="mt-6">
    <div class="flex justify-between items-center mb-2">
      <div class="flex justify-between w-full font-sarabun text-gray-800">
        <span   class="flex-1 text-center">Name</span>
        <span class="flex-1 text-center">Price</span>
        <span class="flex-1 text-center">Amount</span>
      </div>
      <div class="flex items-center gap-2 text-gray-500 text-sm ml-3">
        <span>{{ items.length }}/5</span>
        <button
          @click="addItem"
          :disabled="items.length >= 5"
          class="bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1 rounded disabled:opacity-50"
        >
          +
        </button>
      </div>
    </div>

    <hr class="mb-3" />

    <div
      class="flex gap-2 items-center mb-2"
      v-for="(item, index) in items"
      :key="index"
    >

      <input
        v-model="item.name"
        @input="updateItems"
        type="text"
        placeholder="Name"
        class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-1/3"
      />
      <input
        v-model="item.price"
        @input="updateItems"
        type="text"
        placeholder="Price"
        class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-1/3"
      />
      <input
        v-model="item.amount"
        @input="updateItems"
        type="text"
        placeholder="Amount"
        class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-1/3"
      />

      <button
        @click="removeItem(index)"
        class="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white text-m px-3 py-1 rounded"
      >
        <TrashIcon class="w-4 h-4" />
        Delete
      </button>
    </div>

    <!--Summary-->
    <div class="pt-3 mt-2">
        <h1 class="text-xl font-bold mb-2 mt-15">Summary</h1>
        <div class="flex gap-5">
          <div>
            <label class="flex justify-between items-center mb-1 mt-2 font-sarabun">Amount</label>
              <div class="inline-flex items-center justify-center min-w-[100px] px-3 py-2 border border-black/30 rounded text-black">
                <span>{{ totalQty}}</span>
              </div>
          </div>
          <div>
            <label class="flex justify-between items-center mb-1 mt-2 font-sarabun">Total</label>
              <div class="inline-flex items-center justify-center min-w-[100px] px-3 py-2 border border-black/30 rounded text-black">
                <span>{{ totalPrice}}</span>
              </div>
          </div>
        </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { TrashIcon } from '@heroicons/vue/24/outline'
import { useRouter } from 'vue-router'
import { defineProps, defineEmits } from 'vue'

const router = useRouter()

const props = defineProps<{
  modelValue: Array<{ name: string; price: number; amount: number }>
}>()

const emits = defineEmits<{
  'update:modelValue': [value: Array<{ name: string; price: number; amount: number }>]
}>()

interface Item {
  name: string,
  price: number,
  amount: number
}

const items = ref<Item[]>(props.modelValue || [{ name: '', price: 0, amount: 0 }])

watch(() => props.modelValue, (newVal) => {
  if (newVal && newVal.length > 0) {
    items.value = [...newVal]
  }
}, { deep: true })

const addItem = () => {
  if (items.value.length < 5) {
    items.value.push({ name: '', price: 0, amount: 0 })
    updateItems()
  }
}

const removeItem = (index: number) => {
  items.value.splice(index, 1)
  updateItems()
}

const updateItems = () => {
  emits('update:modelValue', items.value)
}

const totalQty = computed(() => items.value.reduce((sum, item) => sum + (Number(item.amount) || 0), 0))
const totalPrice = computed(() =>
  items.value.reduce((sum, item) => sum + ((Number(item.price) || 0) * (Number(item.amount) || 0)), 0)
)
</script>
