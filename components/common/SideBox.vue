<script setup lang="ts">
const route = useRoute();
const isOpen = ref(false)
const menuItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" class="w-6 h-6"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8v-10h-8v10zm0-18v6h8V3h-8z"/></svg>`
  },
  {
    label: "Customer",
    path: "/customers",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16" class="w-6 h-6"><path d="M8 7C9.65685 7 11 5.65685 11 4C11 2.34315 9.65685 1 8 1C6.34315 1 5 2.34315 5 4C5 5.65685 6.34315 7 8 7Z"/><path d="M14 12C14 10.3431 12.6569 9 11 9H5C3.34315 9 2 10.3431 2 12V15H14V12Z"/></svg>`
  },
  { label: "Add Bill",
   path: "/add-bill", 
   icon: `<svg  viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" class="w-6 h-6"><path d="M4 12H20M12 4V20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>` },

  { label: "Bill List", 
  path: "/bill-list", 
  icon: `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none"
    xmlns="http://www.w3.org/2000/svg">
    <path d="M7 8H21M7 12H21M7 16H21M3 8H3.01M3 12H3.01M3 16H3.01"
      stroke="currentColor" stroke-width="2"
      stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`  
},
];
const isActive = (path:string): boolean =>{
  return route.path.startsWith(path)
}
</script>

<template>
    <button
    class="md:hidden fixed top-4 left-4 z-[60] bg-[#F5E9D9] p-2 rounded-lg shadow"
    @click="isOpen = !isOpen"
    :class="[
      isOpen ?  `hidden transition-transform duration-300 -translate-x-full md:translate-x-0` :'  translate-x-0 transition-transform duration-300'
    ]"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke-width="2"
      stroke="currentColor"
      class="w-6 h-6"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M4 6h16M4 12h16M4 18h16"
      />
    </svg>
  </button>

  <aside
    class="fixed top-0 left-0 h-screen w-64 bg-[#F5E9D9] shadow-xl shadow-black/75 px-2 py-4 flex flex-col rounded-r-2xl transition-transform duration-300 z-50
    md:translate-x-0
    "
    :class="isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'"
  >
    <h1 class="font-bold text-2xl flex justify-center mt-3">PROJECT BILLS</h1>

    <nav class="flex flex-col space-x-3 mt-24 pl-4">
      <NuxtLink
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        class="flex items-center gap-6 py-4 pl-10"
        :class="{
          'bg-[rgba(81,155,221,0.76)] text-white rounded-md':
            isActive(item.path),
        }"
         @click="isOpen = false"
      >
        <span v-html="item.icon || `<svg class='w-6 h-6' fill='none' xmlns='http://www.w3.org/2000/svg'></svg>`"></span>
        <span class="text-right">{{ item.label }}</span>
      </NuxtLink>
    </nav>
  </aside>
    <div
    v-if="isOpen"
    class="fixed inset-0 bg-black/40 z-40 md:hidden"
    @click="isOpen = false"
  ></div>
</template>



