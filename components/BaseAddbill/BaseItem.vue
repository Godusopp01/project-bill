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
        :value="modelName"
        @input="emit('update:modelName', ($event.target as HTMLInputElement).value)"
        type="text"
        placeholder="Name"
        class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-1/3"
      />


    <input
      :value="modelPrice"
      @input="emit('update:modelPrice', Number(($event.target as HTMLInputElement).value))"
      type="number"
      placeholder="Price"
      :min="1"
      class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-1/3"
    />

    <input
      :value="modelQty"
      @input="emit('update:modelQty', Number(($event.target as HTMLInputElement).value))"
      type="number"
      placeholder="Amount"
      :min="1"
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
import { ref } from 'vue'
import { TrashIcon } from '@heroicons/vue/24/outline'
import { useRouter } from 'vue-router'

const router = useRouter()

interface Item {
  name: string
  price: number
  qty: number
  amount: number
  total: number
 
}

defineProps<{
  modelName: string
  modelPrice: number
  modelQty: number
}>()

const emit = defineEmits<{
  (e: 'update:modelName', value: string): void
  (e: 'update:modelPrice', value: number): void
  (e: 'update:modelQty', value: number): void
  (e: 'remove', index: number): void
}>()



const items = ref<Item[]>([{ name: '', price: 0, qty: 0, amount: 0, total: 0 }])

const item = reactive({
  name: '',
  price: '',
  qty: ''
})

const addItem = () => {
  if (items.value.length < 5) {
    items.value.push({ name: '', price: 0, qty: 0, amount: 0, total:0 })
  }
}
const removeItem = (index: number) => {
  emit('remove', index)
}
const form = ref({
    customer:''
})

const total = computed(() => {
  return items.value.reduce((sum, item) => sum + Number(item.total || 0), 0)
})
const totalQty = computed(() => items.value.reduce((sum, item) => sum + item.qty,0))
const totalPrice = computed(() =>
  items.value.reduce((sum, item) => sum + (item.price * item.qty), 0)
)
</script>
