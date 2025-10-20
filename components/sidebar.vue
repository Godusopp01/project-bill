<template>
  <aside class="flex min-h-screen w-64  flex-col bg-[#f5efe4] p-6 shadow-xl rounded-3xl border border-gray-200">
    <div class="mb-12">
      <h2 class="text-3xl font-bold text-gray-800 tracking-wider">PROJECT BILLS</h2>
    </div>

    <nav>
      <ul class="space-y-4">
        <li>
          <NuxtLink
            to="/dashboard"
            class="flex items-center gap-4 rounded-lg p-3 text-gray-600 hover:bg-gray-200"
            
          >
            <Squares2X2Icon class="h-6 w-6" />
            <span class="font-medium text-black">Dashboard</span>
          </NuxtLink>
        </li>

        <li>
          <NuxtLink
            to="/customers"
            class="flex items-center gap-4 rounded-lg p-3 text-gray-600 hover:bg-gray-200"
            :class="{ 'font-semibold text-white bg-blue-400 shadow-sm': isCustomerSectionActive }"
            
          >
            <UserIcon class="h-6 w-6" />
            <span class="font-medium text-black">Customer</span>
          </NuxtLink>
        </li>
        
        <li>
          <NuxtLink
            to="/bills/add"
            class="flex items-center gap-4 rounded-lg p-3 text-gray-600 hover:bg-gray-200"
            
          >
            <PlusIcon class="h-6 w-6" />
            <span class="font-medium text-black">Add bill</span>
          </NuxtLink>
        </li>
        
        <li>
          <NuxtLink
            to="/bills"
            class="flex items-center gap-4 rounded-lg p-3 text-gray-600 hover:bg-gray-200"
            
          >
            <QueueListIcon class="h-6 w-6" />
            <span class="font-medium text-black">Bill list</span>
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import {Squares2X2Icon, PlusIcon, QueueListIcon} from '@heroicons/vue/24/outline'
import { UserIcon } from '@heroicons/vue/24/solid'

const route = useRoute()

const isCustomerSectionActive = computed(() => {
  return route.path.startsWith('/customers')
})
</script>

<style> 

</style>