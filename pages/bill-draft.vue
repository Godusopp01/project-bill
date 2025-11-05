<template>
  <Buttonback    @click="gotoAddbill" />
  <div class="w-full max-w-2xl bg-[#F4EFEF] mx-auto p-6 rounded-lg shadow-md">
    <h1 class="text-2xl font-bold mb-2">Draft</h1>
    <hr class="border-[#0000003B]" />

    <!-- title -->
    <div class="grid grid-cols-1 mt-3 gap-4">
      <div>
        <label for="id" class="w-full text-m font-sarabun mb-1">Title</label>
        <input
          id="id"
          type="text"
          placeholder="Placeholder ItemName"
          class="w-full px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black mt-2"
        />
      </div>
    </div>

    <!-- Detail -->
    <div class="mt-4">
      <label class="block text-m font-sarabun mb-1">Detail</label>
      <hr class="border-[#0000003B]" />
      <div class="grid grid-cols-2 mt-3 gap-10">
        <div>
          <label for="id" class="block text-m font-sarabun mb-1">Amount</label>
          <input
          id="id"
          type="text"
          placeholder="Amount"
          class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-full"
        />
        </div>
        <div>
          <label for="id" class="block text-m font-sarabun mb-1">Customer</label>
          <select class="w-full px-3 py-2 border border-black/30 rounded text-black">
          <option value="">-- Select --</option>
          <option value="customer1">Customer 1</option>
          <option value="customer2">Customer 2</option>
        </select>
        </div>
      </div>
      <div class="grid grid-cols-2 mt-3 gap-10">
        <div>
          <label for="id" class="block text-m font-sarabun mb-1">Date</label>
          <input
          id="id"
          type="text"
          placeholder="Amount"
          class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-full"
        />
        </div>
        <div>
          <label for="id" class="block text-m font-sarabun mb-1">Payment</label>
          <select class="w-full px-3 py-2 border border-black/30 rounded text-black">
          <option value="">-- Select Payment --</option>
          <option value="customer1">Customer 1</option>
          <option value="customer2">Customer 2</option>
        </select>
        </div>
      </div>
    </div>

    <!--Description-->
    <div>
      <label for="id" class="block text-m font-sarabun mb-2 mt-10">Description</label>
        <textarea
          id="description"
          placeholder="Enter Detail"
          class="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
          rows="4"
      ></textarea>
    </div>

        <!--button-->
        <div class="flex justify-between items-center mt-5">
            <button  class="bg-[#adadad] text-grey px-6 py-2 rounded-md">Delete</button>
            <div class="flex gap-4">
                <button @click="cancelDraft" class="bg-[#e7eaee] px-4 py-2 rounded">Cancel</button>
                <button @click="createBill" class="bg-[#519bdd] hover:bg-blue-600 text-white px-12 py-2 rounded">Save</button>
            </div>
        </div>
    </div>
  
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { TrashIcon } from '@heroicons/vue/24/outline'
import { useRouter } from 'vue-router'
import Buttonback from '~/components/base/Buttonback.vue'
const router = useRouter()

interface Item {
  name: string
  price: number
  total: number
  amount: number
}

const items = ref<Item[]>([])
 function gotoAddbill() {
  router.push('/add-bill')
 }
const addItem = () => {
  if (items.value.length < 5) {
    items.value.push({ name: '', price: 0, total: 0, amount: 0})
  }
}
const description = ref('')
const removeItem = (index: number) => {
  items.value.splice(index, 1)
}

const createBill = () => {
    alert(`Bill create:\nCustomer: ${form.value.customer}\nTotal: ${total.value.toFixed(2)}`);
};

const cancelDraft = () => {
  router.push('/add-bill')
}
//fix
const total = computed(() => {
  return items.value.reduce((sum, item) => sum + Number(item.total || 0), 0)
})
const form = ref({
    customer:''
})
</script>
