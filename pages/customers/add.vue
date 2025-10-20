<template>
  <div class="flex bg-[#f5efe4] min-h-screen">
    <Sidebar />
    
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
import Sidebar from '~/components/sidebar.vue';
import CustomerForm from '~/components/CustomerForm.vue';
import { useCustomers } from '../../composables/useCustomers'; 
import { ArrowLeftIcon } from '@heroicons/vue/24/outline';

const router = useRouter();
const { addCustomer } = useCustomers();


interface CustomerFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  
}

function handleCreateCustomer(formData: CustomerFormData) {
 addCustomer(formData);
  router.push('/customers');
}

function goBack() {
  router.back();
}
</script>