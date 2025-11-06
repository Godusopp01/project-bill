<template>
  <div class="flex bg-[#F5EBE0] min-h-screen">
    
    
    <main class="flex-1 p-4 sm:p-8 overflow-y-auto">
     <BackButton @click="goBack" />


      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        
        <div class="lg:col-span-2">
        <CustomerForm
  :initialData="customerToEdit"
  submit-button-text="Save"
  :showPayment="true"  
  :paymentOptions="paymentOptions" 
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
              <BillItem 
                v-for="item in customers_user" 
                :key="item.id"         
                :item="item"           
                @view-detail="viewDetail" 
              />
            </div>
            </div>
        </div>
        
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import CustomerForm from '~/components/Form.Customer/CustomerForm.vue'
import BackButton from '~/components/basecustomer/BackButton.vue'
import BillItem from '~/components/Form.Customer/BillItem.vue'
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

type CustomerUser = {
  id: number 
  category: string
  dueDate: string
  price: string
  statusColor: string
}

const customers_user = ref<CustomerUser[]>([ 
  {
    id: 1, 
    category: 'Car',
    dueDate: 'Oct 02',
    price: 'THB 1,452',
    statusColor: 'bg-red-500'
  },
  {
    id: 2, 
    category: 'Car',
    dueDate: 'May 02',
    price: 'THB 1,452',
    statusColor: 'bg-green-500'
  },
  {
    id: 3, 
    category: 'Car',
    dueDate: 'Sep 02',
    price: 'THB 1,452',
    statusColor: 'bg-yellow-500'
  }
])

const viewDetail = (item: CustomerUser) => {
  console.log('View detail (from BillItem component):', item)
}

const customerToEdit = computed(() => {
  const id = Number(route.params.id)
  return customers.value.find(c => c.id === id) || {}
})



async function handleSave(formData: any) {
  try {
    const currentCustomerId = Number(route.params.id)
    if (!currentCustomerId) {
      console.error('Cannot update: Customer ID is missing from route.')
      return
    }
    const dataToSave: any = {
      ...customerToEdit.value, 
      ...formData,            
      id: currentCustomerId,
      bank: formData.paymentMethod?.label || '', 
      payment: ''                                
    }
    delete dataToSave.paymentMethod;

    console.log('Final complete data being sent:', dataToSave);
    
    await customerStore.updateCustomerToAPI(dataToSave)
    
    router.push('/customers')

  } catch (err) {
    console.error('Update failed (in handleSave):', err)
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