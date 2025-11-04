<template>
 <div class="bg-[#F5EBE0] min-h-screen flex">
    <main class="flex-1 p-6">
      <div class="flex items-center mb-6 gap-4">
       <BackButton @click="goBack" />
          <SearchInput 
          placeholder="Type in to Search"
          class="flex-1 max-w-md"
        />
         <NuxtLink to="/customers/add" class="ml-auto">
        <button class="bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-500 mt-25 ">ADD</button>
        </NuxtLink>
      </div>

      <div class="space-y-4">
        <div class="flex px-4 py-5 bg-[#E8DED0] rounded-lg shadow-sm text-sm font-semibold text-black-600">
          <div class="w-1/12">ID</div>
          <div class="w-3/12">NAME</div>
          <div class="w-2/12">TEL</div>
          <div class="w-3/12">EMAIL</div>
          </div>

        <div v-for="customer in customers" :key="customer.id" 
             class="flex items-center p-4 py-2 bg-[#f5efe4] rounded-lg shadow-sm border border-gray-300">
          <div class="w-1/12 text-blue-500 font-bold">{{ customer.id }}</div>
          <div class="w-3/12">{{ customer.firstname }} {{ customer.lastname }}</div>
          <div class="w-2/12">{{ customer.phone }}</div>
          <div class="w-3/12">{{ customer.email }}</div>

          <div class="w-3/12 flex justify-center items-center gap-3">

            <NuxtLink :to="`/customers/edit/${customer.id}`">
            <button class="bg-gray-400 text-black-500 px-4 py-1 rounded-md text-sm font-medium hover:bg-gray-300">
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
import { useRouter } from 'vue-router';
import { useCustomerStore } from '~/stores/customer'
import BackButton from '~/components/basecustomer/BackButton.vue'
import SearchInput from '~/components/basecustomer/SearchInput.vue'

const router = useRouter();
const customerStore = useCustomerStore()
const customers = computed(() => customerStore.customers)

async function loadCustomers() {
  try {
    await customerStore.fetchCustomersFromAPI()
  } catch (error) {
    console.error('Failed to load customers:', error) 
  }
}

onMounted(async () => {
  await loadCustomers()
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