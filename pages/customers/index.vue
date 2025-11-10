<template>
 <div class="bg-[#F5EBE0] min-h-screen flex">
    <main class="flex-1 p-6">
<div class="flex flex-col gap-4 mb-6">
  <div class="flex items-center gap-4">
    <BackButton @click="goBack" />
    <SearchInput 
      placeholder="Type in to Search"
      class="flex-1 max-w-md"
      v-model="searchQuery"
    />
  </div>

  <div class="flex justify-end">
    <NuxtLink to="/customers/add">
      <button id="add-button" class="bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-500">
        ADD
      </button>
    </NuxtLink>
  </div>
</div>

      <div class="space-y-4">
      <CustomerListHeader />

        <div v-for="customer in customers" :key="customer.id" 
             class="flex items-center p-4 py-2 bg-[#f5efe4] rounded-lg shadow-sm border border-gray-300">
          <div class="w-1/12 text-blue-500 font-bold">{{ customer.id }}</div>
          <div class="w-3/12">{{ customer.firstname }} {{ customer.lastname }}</div>
          <div class="w-2/12">{{ customer.phone }}</div>
          <div class="w-3/12">{{ customer.email }}</div>

          <div class="w-3/12 flex justify-center items-center gap-3">

            <NuxtLink :to="`/customers/edit/${customer.id}`">
            <button id="detail-button" class="bg-gray-400 text-black-500 px-4 py-1 rounded-md text-sm font-medium hover:bg-gray-300">
              Detail
            </button>
            </NuxtLink>
            
          </div>
        </div>

      </div>
    </main> 
  </div>
</template>


<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useCustomerStore } from '~/stores/customer'
import BackButton from '~/components/basecustomer/BackButton.vue'
import SearchInput from '~/components/basecustomer/SearchInput.vue'
import CustomerListHeader from '~/components/basecustomer/CustomerListHeader.vue'

const router = useRouter();
const customerStore = useCustomerStore()
const customers = computed(() => {
  let filteredCustomers = [...customerStore.customers];
  if (searchQuery.value) {
    const lowerCaseQuery = searchQuery.value.toLowerCase();
    
    filteredCustomers = filteredCustomers.filter(customer => {
      const firstnameMatch = customer.firstname.toLowerCase().includes(lowerCaseQuery)
      const lastnameMatch = customer.lastname.toLowerCase().includes(lowerCaseQuery)
      const emailMatch = customer.email.toLowerCase().includes(lowerCaseQuery)
      const phoneMatch = customer.phone.toLowerCase().includes(lowerCaseQuery)
      
      return firstnameMatch || lastnameMatch || emailMatch || phoneMatch
    })
  }
  return filteredCustomers.sort((a, b) => a.id - b.id);
});
const searchQuery = ref('');

async function loadCustomers() {
  try {
    await customerStore.fetchCustomersFromAPI()
  } catch (error) {
    console.error('Failed to load customers:', error) 
  }
}

onMounted(async () => {
  
  if (customers.value.length === 0) {
    console.log('Store is empty, fetching from API...')
    await loadCustomers()
  } else {
    console.log('Using existing (updated) data from Pinia store.')
  }
})
function goBack() {
  router.back();
}

definePageMeta({
  layout: 'default' 
})

</script>

<style scoped>

</style>