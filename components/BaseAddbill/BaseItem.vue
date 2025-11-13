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
          id="`item_add_${index}`"
          :disabled="items.length >= 5"
          class="bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1 rounded disabled:opacity-50"
        >
          +
        </button>
      </div>
    </div>

    <hr class="mb-3" />

    <div
      class="flex flex-col gap-2 mb-4"
      v-for="(item, index) in items"
      :key="index"
    >
      <div class="flex gap-2 items-start">
        <div class="w-1/3">
          <input
            v-model="item.name"
            id="`item_name_${index}`"
            @input="updateItems"
            type="text"
            placeholder="Name"
            class="w-full px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black"
          />
        </div>

        <div class="w-1/3">
          <input
            v-model="item.price"
            id="`item_price_${index}`"
            @input="(e) => handleNumberInput(e, index, 'price')"
            @blur="() => validateField(index, 'price')"
            type="text"
            placeholder="Price"
            :class="[
              'w-full px-3 py-2 border rounded placeholder-gray-400 text-black',
              errors[index]?.price ? 'border-red-500' : 'border-black/30'
            ]"
          />
          <p v-if="errors[index]?.price" class="text-red-500 text-xs mt-1">
            {{ errors[index]?.price }}
          </p>
        </div>

        <div class="w-1/3">
          <input
            v-model="item.amount"
            id="`item_amount_${index}`"
            @input="(e) => handleNumberInput(e, index, 'amount')"
            @blur="() => validateField(index, 'amount')"
            type="text"
            placeholder="Amount"
            :class="[
              'w-full px-3 py-2 border rounded placeholder-gray-400 text-black',
              errors[index]?.amount ? 'border-red-500' : 'border-black/30'
            ]"
          />
          <p v-if="errors[index]?.amount" class="text-red-500 text-xs mt-1">
            {{ errors[index]?.amount }}
          </p>
        </div>

        <button
          @click="removeItem(index)"
          id="`item_remove_${index}`"
          class="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white text-m px-3 py-1 rounded whitespace-nowrap"
        >
          <TrashIcon class="w-4 h-4" />
          Delete
        </button>
      </div>
    </div>

    <!--Summary-->
    <div class="pt-3 mt-2">
      <h1 class="text-xl font-bold mb-2 mt-15">Summary</h1>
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
            <span>{{ totalPrice }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { TrashIcon } from '@heroicons/vue/24/outline'

const props = defineProps<{
  modelValue: Array<{ name: string; price: number; amount: number }>
}>()

const emits = defineEmits<{
  'update:modelValue': [value: Array<{ name: string; price: number; amount: number }>]
}>()

interface Item {
  name: string
  price: number
  amount: number
}

interface ErrorItem {
  price?: string
  amount?: string
}

const items = ref<Item[]>(props.modelValue || [{ name: '', price: 0, amount: 0 }])
const errors = ref<Record<number, ErrorItem>>({})

watch(() => props.modelValue, (newVal) => {
  if (newVal && newVal.length > 0) {
    items.value = [...newVal]
  }
}, { deep: true })

const handleNumberInput = (e: Event, index: number, field: 'price' | 'amount') => {
  const target = e.target as HTMLInputElement
  let value = target.value

  if (field === 'price') {
    value = value.replace(/[^\d.]/g, '')
    const parts = value.split('.')
    if (parts.length > 2) {
      value = parts[0] + '.' + parts.slice(1).join('')
    }
  } else {
    value = value.replace(/\D/g, '')
  }

  target.value = value
  items.value[index]![field] = Number(value) || 0

  if (!errors.value[index]) errors.value[index] = {}
  errors.value[index]![field] = ''

  updateItems()
}

const validateField = (index: number, field: 'price' | 'amount') => {
  if (!errors.value[index]) errors.value[index] = {}

  const value = String(items.value[index]![field]).trim()

  if (value && !/^\d+\.?\d*$/.test(value)) {
    errors.value[index]![field] = 'Please enter numbers only'
    return false
  }

  if (value && Number(value) <= 0) {
    errors.value[index]![field] = field === 'price'
      ? 'Price must be greater than 0'
      : 'Amount must be greater than 0'
    return false
  }

  errors.value[index]![field] = ''
  return true
}

const addItem = () => {
  if (items.value.length < 5) {
    items.value.push({ name: '', price: 0, amount: 0 })
    updateItems()
  }
}

const removeItem = (index: number) => {
  items.value.splice(index, 1)

  delete errors.value[index]

  // Re-index errors
  const newErrors: Record<number, ErrorItem> = {}
  Object.keys(errors.value).forEach(key => {
    const numKey = Number(key)
    const errorItem = errors.value[numKey]

    if (errorItem) {
      if (numKey > index) {
        newErrors[numKey - 1] = errorItem
      } else if (numKey < index) {
        newErrors[numKey] = errorItem
      }
    }
  })
  errors.value = newErrors

  updateItems()
}

const updateItems = () => {
  emits('update:modelValue', items.value)
}

const totalQty = computed(() =>
  items.value.reduce((sum, item) => sum + (Number(item.amount) || 0), 0)
)

const totalPrice = computed(() =>
  items.value.reduce((sum, item) => sum + ((Number(item.price) || 0) * (Number(item.amount) || 0)), 0)
)
</script>
