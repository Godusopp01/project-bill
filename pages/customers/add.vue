<template>
  <div class="flex bg-[#F5EBE0] min-h-screen">
   
    
    <main class="flex-1 p-2 sm:p-8">
     <BackButton @click="goBack" />

      <CustomerForm 
        @submit="handleCreateCustomer" 
        @cancel="goBack"
        class="mt-6"
      />

    </main>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import CustomerForm from '~/components/Form.Customer/CustomerForm.vue';
import { useCustomerStore } from '~/stores/customer'
import BackButton from '~/components/basecustomer/BackButton.vue';

const router = useRouter();
const customerStore = useCustomerStore()

interface CustomerFormData {
  firstname: string
  lastname: string
  email: string
  phone: string
  address: string
  payment: string
  bank: string
  account: string
}
interface PaymentOption {
  id: number | string;
  label: string;
  iconUrl: string;
}

const paymentOptions: PaymentOption[] = [
  { id: 1, label: "QR Payment", iconUrl: "/imgPayment.png" },
  { id: 2, label: "Master Card", iconUrl: "/MasterCard.png" },
];

async function handleCreateCustomer(formData: CustomerFormData & { paymentMethod?: PaymentOption | null }) {
  try {
    const payload = {
      ...formData,
      bank: formData.paymentMethod?.label || '',  
    }
    await customerStore.addCustomerToAPI(payload)
    router.push('/customers')
  } catch (error) {
    console.error('Failed to add customer:', error)
  }
}
function goBack() {
  router.back();
}
</script>