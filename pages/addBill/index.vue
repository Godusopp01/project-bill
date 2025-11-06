<template>
  <Buttonback @click="goToDashboard" />
  <div class="w-full max-w-2xl bg-[#F4EFEF] mx-auto p-6 rounded-lg shadow-md">
    <h1 class="text-2xl font-bold mb-2">Create Bills</h1>
    <hr class="border-[#0000003B]" />

    <!-- ID + DATE -->
    <div class="grid grid-cols-2 mt-3 gap-4">
      <div>
        <label for="id" class="block text-m font-sarabun mb-1">TYPE</label>
        <input
          id="id"
          type="text"
          placeholder="Input Here"
          class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-full"
        />
      </div>

      <div>
        <label for="date" class="block text-m font-sarabun mb-1">DATE</label>
        <input
          id="date"
          type="date"
          class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-full"
        />
      </div>
    </div>

    <!-- Customer -->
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

    <!-- Item Section -->
    <div class="mt-6">
      <div class="flex justify-between items-center mb-3">
        <div class="flex gap-x-33 font-sarabun text-gray-800">
          <span>Name</span>
          <span>Price</span>
          <span>Amount</span>
        </div>

        <div class="flex items-center gap-2 text-gray-500 text-sm">
          <span>{{ items.length }}/5</span>
          <button
            @click="addItem"
            :disabled="items.length >= 5"
            class="bg-blue-500 hover:bg-blue-600 text-black text-sm px-3 py-1 rounded disabled:opacity-50"
          >
            +
          </button>
        </div>
      </div>
      <hr class="border-[#0000005B]" />
      <!-- Input Rows -->
      <div
        class="flex gap-2 items-center mb-2 mt-3"
        v-for="(item, index) in items"
        :key="index"
      >
        <input
          v-model="item.name"
          type="text"
          placeholder="input"
          class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-1/3"
        />
        <input
          v-model.number="item.price"
          type="text"
          placeholder="input"
          class="px-3 py-2 border border-black/30 rounded placeholder-gray-400 text-black w-1/3"
        />
        <input
          v-model.number="item.qty"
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
    <!--Sum-->
    <div class="pt-3 mt-2">
        <h1 class="text-xl font-bold mb-2 mt-15">Summary</h1>
        <div class="flex justify-between items-center mb-1 mt-2 font-sarabun">
            <span>Amount</span>
        </div>
        <div class="px-3 py-2 border border-black/30 rounded text-black w-1/3">
          <span>{{ totalQty}}</span>
        </div>
        
        <div class="flex justify-between items-center mb-1 mt-2 font-sarabun">
            <span>Total</span>
        </div>
        <div class="px-3 py-2 border border-black/30 rounded text-black w-1/3">
          <span>{{ totalPrice}}</span>
        </div>
        
        <!--button-->
        <div class="flex justify-between items-center mt-5">
            <button @click="createDraft" type="button" class="bg-[#adadad] text-grey px-6 py-2 rounded-md">Draft</button>
            <div class="flex gap-4">
                <button type="button" @click="cancelForm" class="bg-[#e7eaee] hover:bg-grey-500 px-4 py-2 text-[#64748b] rounded">Cancel</button>
                <button @click="createBill" class="bg-[#519bdd] hover:bg-blue-500 text-white px-12 py-2 rounded">create</button>
            </div>
        </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { TrashIcon } from '@heroicons/vue/24/outline'
import { useRouter } from 'vue-router'
import Buttonback from '~/components/base/Buttonback.vue'
import Button from '~/components/basecustomer/Button.vue'
import FormDraftBill from '~/pages/Form-Draft-Bill.vue'

const router = useRouter()

interface Item {
  name: string
  price: number
  qty: number
  amount: number
  total: number
}

const items = ref<Item[]>([])

const item = reactive({
  name: '',
  price: '',
  qty: ''
})
const addItem = () => {
  if (items.value.length < 5) {
    items.value.push({ name: '', price: 0, qty: 0, amount: 0, total: 0})
  }
}

const removeItem = (index: number) => {
  items.value.splice(index, 1)
}

const createBill = () => {
    alert(`Bill create:\nCustomer: ${form.value.customer}\nTotal: ${total.value.toFixed(2)}`);
};
function createDraft() {
  router.push('/Form-Draft-Bill')  
}
function goToDashboard() {
  router.push('/dashboard')
}
function cancelForm() {
  router.push('/dashboard')
}
//fix
const total = computed(() => {
  return items.value.reduce((sum, item) => sum + Number(item.total || 0), 0)
})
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
//////////////////////////////////////
const totalQty = computed(() => items.value.reduce((sum, item) => sum + item.qty,0))
const totalPrice = computed(() =>
  items.value.reduce((sum, item) => sum + (item.price * item.qty), 0)
)
</script>
