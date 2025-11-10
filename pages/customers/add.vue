<template>
  <div class="flex bg-[#F5EBE0] min-h-screen">
   
    <main class="flex-1 p-2 sm:p-8">
     <BackButton id = "back" @click="goBack" />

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

async function handleCreateCustomer(formData: any) { 
  
  try {
    const payload: any = {
      ...formData, 
      bank: formData.paymentMethod?.label || '',  
      payment: ''                               
    };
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