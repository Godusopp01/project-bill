<template>
  <div class="flex bg-[#F5EBE0] min-h-screen">
    
    
    <main class="flex-1 p-4 sm:p-8 overflow-y-auto">
     <BackButton @click="goBack" />


      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch min-h-full">
        
        <div class="lg:col-span-2">
        <CustomerForm
  :initialData="customerToEdit"
  submit-button-text="Save"
  :showPayment="false"
  @submit="handleSave"
  @cancel="goBack"
>
  <template #title>
    <div class="flex items-baseline gap-2">
      <h1 class="text-3xl font-bold text-gray-800">Detail Customer</h1>
      <span class="text-3xl font-bold text-red-600">(Can edit)</span>
    </div>
  </template>
</CustomerForm>
        </div>

        <div class="lg:col-span-1 h-full">
          <div class="bg-white p-6 rounded-xl shadow-lg h-full ">
            <h2 class="text-lg font-bold text-gray-800 mb-4 ">Related Bill</h2>
            
             <div class="space-y-4">
    <div 
      v-for="(item, index) in customers_user" 
      :key="index"
      class="bg-white p-4 rounded-lg shadow-md flex items-center gap-4"
    >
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
        @click="viewDetail(item)"
        class="px-4 py-1 bg-gray-200 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-300"
      >
        VIEW
      </button>
    </div>
  </div>
          </div>
        </div>
        
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import CustomerForm from '~/components/Form.Customer/CustomerForm.vue'
import BackButton from '~/components/basecustomer/BackButton.vue'
import { useCustomerStore } from '~/stores/customer'
import { storeToRefs } from 'pinia'

const router = useRouter()
const route = useRoute()


const customerStore = useCustomerStore()
const { customers } = storeToRefs(customerStore)

interface PaymentOption {
  id: number | string;
  label: string;
  iconUrl: string;
}

const paymentOptions: PaymentOption[] = [
  { id: 1, label: "QR Payment", iconUrl: "/imgPayment.png" },
  { id: 2, label: "Master Card", iconUrl: "/MasterCard.png" },
];

const customers_user = ref([
  {
    category: 'Car',
    dueDate: 'Oct 02',
    price: 'THB 1,452',
    statusColor: 'bg-red-500'
  },
  {
    category: 'Car',
    dueDate: 'May 02',
    price: 'THB 1,452',
    statusColor: 'bg-green-500'
  },
  {
    category: 'Car',
    dueDate: 'Sep 02',
    price: 'THB 1,452',
    statusColor: 'bg-yellow-500'
  }
])

type CustomerUser = {
  category: string
  dueDate: string
  price: string
  statusColor: string
}


const viewDetail = (item: CustomerUser) => {
  console.log('View detail:', item)
}

const customerToEdit = computed(() => {
  const id = Number(route.params.id)
  return customers.value.find(c => c.id === id) || {}
})

async function handleSave(formData: any) {
  try {
    await customerStore.updateCustomerToAPI(formData)
    router.push('/customers')
  } catch (err) {
    console.error('Update failed', err)
  }
}

function goBack() {
  router.back()
}

onMounted(async () => {
  if (customers.value.length === 0) {
    await customerStore.fetchCustomersFromAPI()
  }
})
</script>