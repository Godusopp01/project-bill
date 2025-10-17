<script setup lang="ts">
const route = useRoute();

const menuItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" class="w-6 h-6"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8v-10h-8v10zm0-18v6h8V3h-8z"/></svg>`
  },
  {
    label: "Customer",
    path: "/customer",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16" class="w-6 h-6"><path d="M8 7C9.65685 7 11 5.65685 11 4C11 2.34315 9.65685 1 8 1C6.34315 1 5 2.34315 5 4C5 5.65685 6.34315 7 8 7Z"/><path d="M14 12C14 10.3431 12.6569 9 11 9H5C3.34315 9 2 10.3431 2 12V15H14V12Z"/></svg>`
  },
  { label: "Add Bill",
   path: "/add-bill", 
   icon: `<svg  viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" class="w-6 h-6"><path d="M4 12H20M12 4V20" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>` },

  { label: "Bill List", 
  path: "/bill-list", 
  icon: "" },
];
const isActive = (path:string): boolean =>{
  return route.path.startsWith(path)
}
</script>

<template>
  <aside
    class="fixed left-0 top-0 h-screen w-64 bg-[#F5E9D9] shadow-xl shadow-black/75 px-2 py-4 flex flex-col rounded-2xl  md:shadow-xl z-50  "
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
      >
        <span v-html="item.icon || `<svg class='w-6 h-6' fill='none' xmlns='http://www.w3.org/2000/svg'></svg>`"></span>
        <span class="text-right">{{ item.label }}</span>
      </NuxtLink>
    </nav>
  </aside>
  
</template>



