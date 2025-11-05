<template>
  <div class="flex bg-[#F5EBE0] min-h-screen">
   
    <main class="flex-1 p-2 sm:p-8">
     <BackButton @click="goBack" />

      <CustomerForm 
        @submit="handleCreateCustomer" 
        @cancel="goBack"
        class="mt-6"
        :paymentOptions="paymentOptions"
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


async function handleCreateCustomer(formData: any) { 
  
  try {
    const payload: any = {
      ...formData, 
      bank: formData.paymentMethod?.label || '',  
      payment: ''                               
    };
    delete payload.paymentMethod; 
    delete payload.id;

    console.log('Clean payload for AddCustomer:', payload);
    await customerStore.addCustomerToAPI(payload)
    router.push('/customers')

  } catch (error: any) {
    console.error('Failed to add customer (in add.vue):', error) 
  }
} 

function goBack() {
  router.back();
}
</script>