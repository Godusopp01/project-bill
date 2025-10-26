<template>
 <div class="bg-[#F5EBE0] min-h-screen flex">
    
    

    <main class="flex-1 p-6">
      <div class="flex items-center mb-6 gap-4">
        <button @click="goBack" class="rounded-full hover:bg-gray-200 flex items-center justify-center">
           <ArrowLeftIcon class="h-6 w-6 text-gray-700" />
        </button>
        <div class="flex items-center bg-[#E3DDDDAB] rounded-lg shadow-sm flex-1 max-w-md">
          <MagnifyingGlassIcon class="h-5 w-5 ml-3 text-gray-400" />
          <input type="text" placeholder="Type in to Search" class="flex-1 bg-transparent outline-none p-2" />
        </div>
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
          <div class="w-3/12"></div> </div>

        <div v-for="customer in customers" :key="customer.id" 
             class="flex items-center p-4 py-2 bg-[#f5efe4] rounded-lg shadow-sm border border-gray-300">
          <div class="w-1/12 text-blue-500 font-bold">{{ customer.id }}</div>
          <div class="w-3/12">{{ customer.firstName }} {{ customer.lastName }}</div>
          <div class="w-2/12">{{ customer.phone }}</div>
          <div class="w-3/12">{{ customer.email }}</div>

          <div class="w-3/12 flex justify-end items-center gap-3">

            <button class="bg-gray-400 text-black-500 px-4 py-1 rounded-md text-sm font-medium hover:bg-gray-300">
              Detail
            </button>
            <NuxtLink :to="`/customers/edit/${customer.id}`">
              <button class="p-2 bg-blue-300 rounded-md hover:bg-blue-200">
                  <svg
                  width="20"
                  height="20"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="cursor-pointer hover:scale-110 transition-transform"
                >
                  <path
                    d="M8.29289 3.70711L1 11V15H5L12.2929 7.70711L8.29289 3.70711Z"
                    fill="#519BDD"
                  />
                  <path
                    d="M9.70711 2.29289L13.7071 6.29289L15.1716 4.82843C15.702 4.29799 16 3.57857 16 2.82843C16 1.26633 14.7337 0 13.1716 0C12.4214 0 11.702 0.297995 11.1716 0.828428L9.70711 2.29289Z"
                    fill="#63a6e0"
                  />
                </svg>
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
import { useCustomers } from '../../composables/useCustomers';
import { ArrowLeftIcon, MagnifyingGlassIcon, PencilIcon } from '@heroicons/vue/24/outline'

const router = useRouter();

definePageMeta({
  layout: 'default' 
})

const { customers } = useCustomers();

function goBack() {
  router.back();
}
</script>

<style scoped>

</style>