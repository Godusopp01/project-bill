<template>
  ทำไอดีหน้าดราฟแต่ละหน้าที่เพิ่ม
  <Buttonback @click="gotoAddbill" />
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
          <label for="id" class="block text-m font-sarabun mb-1">Payment</label>
          <select
      v-model="selectedCustomerId"
      class="w-full p-2 border rounded-md  border-gray-300"
    >
      <option disabled value="">-- Select Payment --</option>
      <option
        v-for="customer in customers"
        :key="customer.id"
        :value="customer.id"
      >
        {{ customer.firstName }} {{ customer.lastName }} - {{ customer.email }}
      </option>
    </select>
        </div>
      </div>
      <div class="grid grid-cols-2 mt-3 gap-10">
    
        <div>
          <label for="id" class="block text-m font-sarabun mb-1">Date</label>
          <input
          id="date"
          type="date"
          class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-full"
        />
        </div>

        <div class="mt-4">
      <label class="block text-m font-sarabun mb-1">Customer</label>
      <select
      v-model="selectedCustomerId"
      class="w-full p-2 border rounded-md  border-gray-300"
    >
      <option disabled value="">-- Select Customer --</option>
      <option
        v-for="customer in customers"
        :key="customer.id"
        :value="customer.id"
      >
        {{ customer.firstName }} {{ customer.lastName }} - {{ customer.email }}
      </option>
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
            <div class="flex gap-4">
              <button  class="bg-[#FF0105] text-white px-4 py-2 rounded">Delete</button>
              <button  class="bg-[#519BDD] text-white px-6 py-2 rounded-md">Save Draft</button>
            </div>
            <div class="flex gap-4">
                <button @click="cancelDraft" class="bg-[#e7eaee] text-[#64748b] px-4 py-2 rounded">Cancel</button>
                <button @click="createBill" class="bg-[#22c55e] hover:bg-blue-600 text-white px-12 py-2 rounded">Save</button>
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

/////////////////
const form = ref({
    customer:''
})
////////////////////////
const customers = ref([
  { id: 1, firstName: 'สมชาย', lastName: 'ใจดี', phone: '0812345678', email: 'somchai@example.com' },
  { id: 2, firstName: 'พอฤทัย', lastName: 'กิติคํา', phone: '0812345679', email: 'poruthai@example.com' },
  { id: 3, firstName: 'วรัญญา', lastName: 'ทองดี', phone: '0812345680', email: 'waranya@example.com' },
])

// state สำหรับเก็บลูกค้าที่ถูกเลือก
const selectedCustomerId = ref('')

// หาวัตถุ customer ที่ตรงกับ id ที่เลือก
const selectedCustomer = computed(() =>
  customers.value.find(c => c.id === Number(selectedCustomerId.value))
)
</script>
