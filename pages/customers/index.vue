<template>
 <div class="bg-[#F5EBE0] min-h-screen flex">
    <main class="flex-1 p-6">
      <div class="flex flex-col gap-4 mb-6">
        <div class="flex items-center gap-4">
          <BackButton id ="back.button" @click="goBack" />
          <SearchInput 
            id = "search"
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

const searchQuery = ref('')

const customers = computed(() => {
  let filteredCustomers = [...customerStore.customers]

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    filteredCustomers = filteredCustomers.filter(c => 
      c.firstname.toLowerCase().includes(q) ||
      c.lastname.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q)
    )
  }

  return filteredCustomers.sort((a, b) => a.id - b.id)
})


async function loadCustomers() {
  try {
    
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      const user = JSON.parse(storedUser)
      customerStore.currentUser = user   
    } else {
      customerStore.currentUser = null
    }

  
    await customerStore.fetchCustomersFromAPI()
  } catch (err) {
    console.error('Failed to load customers:', err)
  }
}

onMounted(async () => {
  await loadCustomers()
})

function goBack() {
  router.push('/dashboard') 
}

definePageMeta({
  layout: 'default' 
})
</script>

<style scoped>
</style>