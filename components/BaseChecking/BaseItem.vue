<template>
  <div class="mt-6">
    <div class="flex justify-between items-center mb-2">
      <div class="flex justify-between w-full font-sarabun text-gray-800">
        <span class="flex-1 text-center">Name</span>
        <span class="flex-1 text-center">Price</span>
        <span class="flex-1 text-center">Amount</span>
      </div>
      <div class="flex items-center gap-2 text-gray-500 text-sm ml-3">
        <span>{{ items.length }}/5</span>
        <button
          @click="addItem"
          :disabled="!canAddNextItem"
          class="bg-[#519BDD] hover:bg-[#5490c5] text-white text-sm px-3 py-1 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          +
        </button>
      </div>
    </div>

    <hr class="mb-3" />

    
    <div v-if="hasEmptyName" class="text-red-600 text-sm mb-2 font-sarabun  ">
      กรุณากรอกชื่อสินค้าให้ครบทุกช่อง
    </div>

    <div v-for="(item, index) in items" :key="index" class="flex gap-2 items-center mb-2">
      <input 
        v-model="item.name"   
        type="text"   
        placeholder="ชื่อสินค้า *"   
        :class="[
          'px-3 py-2 border rounded placeholder-gray-400 text-black w-1/3 focus:ring-2 transition-all',
          item.name.trim() === '' ? 'border-red-500 focus:ring-red-500 bg-red-50' : 'border-black/30 focus:ring-blue-500'
        ]"
      />
      <input 
        v-model.number="item.price"  
        type="number" 
        placeholder="ราคา"  
        :class="[
          'px-3 py-2 border rounded placeholder-gray-400 text-black w-1/3 focus:ring-2 transition-all',
          item.price <= 0 ? 'border-red-500 focus:ring-red-500 bg-red-50' : 'border-black/30 focus:ring-blue-500'
        ]"
        min="0.01"
        step="0.01"
      />
      <input 
        v-model.number="item.amount" 
        type="number" 
        placeholder="จำนวน" 
        :class="[
          'px-3 py-2 border rounded placeholder-gray-400 text-black w-1/3 focus:ring-2 transition-all',
          item.amount <= 0 ? 'border-red-500 focus:ring-red-500 bg-red-50' : 'border-black/30 focus:ring-blue-500'
        ]"
        min="1"
      />
      <button 
        @click="removeItem(index)" 
        class="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white text-sm px-2 py-1 rounded transition-all"
      >
        <TrashIcon class="w-4 h-4" />
        Delete
      </button>
    </div>

    <!-- Summary -->
    <div class="pt-3 mt-2">
      <h1 class="text-xl font-bold mb-2">Summary</h1>
      <div class="flex gap-5">
        <div>
          <label class="flex justify-between items-center mb-1 mt-2 font-sarabun">Amount</label>
          <div class="inline-flex items-center justify-center min-w-[100px] px-3 py-2 border border-black/30 rounded text-black">
            <span>{{ totalQty }}</span>
          </div>
        </div>
        <div>
          <label class="flex justify-between items-center mb-1 mt-2 font-sarabun">Total</label>
          <div class="inline-flex items-center justify-center min-w-[100px] px-3 py-2 border border-black/30 rounded text-black">
            <span>{{ totalPrice.toLocaleString('th-TH', { minimumFractionDigits: 2 }) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { TrashIcon } from '@heroicons/vue/24/outline'

interface Product { 
  name: string
  price: number
  amount: number 
}

const props = defineProps<{ 
  modelValue: Product[] 
}>()

const emit = defineEmits<{ 
  (e: 'update:modelValue', value: Product[]): void
  (e: 'update:isValid', value: boolean): void
}>()

 
let iziToast: any = null
const initToast = async () => {
  if (!iziToast) {
    const module = await import('izitoast')
    iziToast = module.default || module
    await import('izitoast/dist/css/iziToast.min.css')
  }
}
onMounted(async () => {
  await initToast()
})

const items = ref<Product[]>([])

 
watch(() => props.modelValue, (newVal) => {
  items.value = newVal.length ? [...newVal] : []
}, { immediate: true, deep: true })

 
watch(items, (newVal) => {
  emit('update:modelValue', newVal)
  
  const isValid = newVal.every(item => 
    item.name.trim() !== '' && 
    item.price > 0 && 
    item.amount > 0
  )
  emit('update:isValid', isValid)
}, { deep: true })

 
const canAddNextItem = computed(() => {
  if (items.value.length === 0) return true
  if (items.value.length >= 5) return false

  const lastItem = items.value.at(-1)!
  
  return (
    lastItem.name.trim() !== '' &&
    lastItem.price > 0 &&
    lastItem.amount > 0
  )
})

 
const addItem = () => {
  if (!canAddNextItem.value) {
    iziToast.warning({
      title: 'กรอกข้อมูลให้ครบก่อน',
      message: 'กรุณากรอกชื่อ ราคา และจำนวนของรายการล่าสุดให้ครบ',
      position: 'topRight',
      timeout: 5000
    })
    return
  }

  items.value.push({ name: '', price: 0, amount: 1 })


}
 
const removeItem = (index: number) => {
  if (index < 0 || index >= items.value.length) return

  const itemToRemove = items.value[index]!
  const itemName = itemToRemove.name.trim() || 'รายการนี้'

  items.value.splice(index, 1)

  iziToast.info({
    title: 'ลบรายการแล้ว',
    message: `ลบ "${itemName}" ออกจากรายการ`,
    position: 'topRight',
    timeout: 3000
  })
}


const totalQty = computed(() => items.value.reduce((s, i) => s + i.amount, 0))
const totalPrice = computed(() => items.value.reduce((s, i) => s + (i.price * i.amount), 0))


const hasEmptyName = computed(() => 
  items.value.some(item => 
    item.name.trim() === '' || 
    item.price <= 0 || 
    item.amount <= 0
  )
)
</script>

<style scoped>
.font-sarabun { 
  font-family: 'Sarabun', sans-serif; 
}
</style>