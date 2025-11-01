<template>
  <div class="flex bg-[#F5EBE0] min-h-screen">
   
    
    <main class="flex-1 p-2 sm:p-8">
      <button @click="goBack" class="rounded-full hover:bg-gray-200">
        <ArrowLeftIcon class="h-6 w-6 text-gray-700" />
      </button>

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
import { ArrowLeftIcon } from '@heroicons/vue/24/outline';

const router = useRouter();
const customerStore = useCustomerStore()
const { addCustomer } = customerStore


interface CustomerFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  account: string;
  paymentMethod: {
    id: number;
    label: string;
    iconUrl: string;
  }
}

function handleCreateCustomer(formData: CustomerFormData) {
 addCustomer(formData);
  router.push('/customers');
}

function goBack() {
  router.back();
}
</script>