<template>
  <div class="flex bg-[#F5EBE0] min-h-screen">
    
    
    <main class="flex-1 p-4 sm:p-8 overflow-y-auto">
      <button @click="goBack" class="p-2 rounded-full hover:bg-gray-100 mb-6">
        <ArrowLeftIcon class="h-6 w-6 text-gray-700" />
      </button>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch min-h-full">
        
        <div class="lg:col-span-2">
        <CustomerForm
  :initialData="customerToEdit"
  submit-button-text="Save"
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
              <div class="bg-white p-4 rounded-lg shadow-md flex items-center gap-4">
                <span class="h-3 w-3 bg-red-500 rounded-full flex-shrink-0"></span>
                <div class="flex-grow">
                  <p class="font-semibold text-gray-800">Car</p>
                  <p class="text-xs text-gray-500">Due Oct 02</p>
                </div>
                <p class="font-semibold text-gray-700">THB 1,452</p>
                <button class="px-4 py-1 bg-gray-200 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-300">VIEW</button>
              </div>

              <div class="bg-white p-4 rounded-lg shadow-md flex items-center gap-4">
                <span class="h-3 w-3 bg-green-500 rounded-full flex-shrink-0"></span>
                <div class="flex-grow">
                  <p class="font-semibold text-gray-800">Car</p>
                  <p class="text-xs text-gray-500">Due May 02</p>
                </div>
                <p class="font-semibold text-gray-700">THB 1,452</p>
                <button class="px-4 py-1 bg-gray-200 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-300">VIEW</button>
              </div>

              <div class="bg-white p-4 rounded-lg shadow-md flex items-center gap-4">
                <span class="h-3 w-3 bg-yellow-500 rounded-full flex-shrink-0"></span>
                <div class="flex-grow">
                  <p class="font-semibold text-gray-800">Car</p>
                  <p class="text-xs text-gray-500">Due Sep 02</p>
                </div>
                <p class="font-semibold text-gray-700">THB 1,452</p>
                <button class="px-4 py-1 bg-gray-200 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-300">VIEW</button>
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
import { ArrowLeftIcon } from '@heroicons/vue/24/outline'
import { useCustomerStore } from '~/stores/customer'
import { storeToRefs } from 'pinia'

const router = useRouter()
const route = useRoute()


const customerStore = useCustomerStore()
const { customers } = storeToRefs(customerStore)
const { updateCustomer } = customerStore


const customerToEdit = computed(() => {
  const customerId = route.params.id as string
  return customers.value.find(customer => customer.id === customerId)
})


function handleSave(updatedData: any) {
  updateCustomer(updatedData)
  goBack()
}

function goBack() {
  router.back()
}
</script>