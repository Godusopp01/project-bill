<template>
  <div class="flex min-h-screen bg-[#F5E9D9]">
    <SideBox />
 
    <div class="flex-1 flex flex-col ml-0 md:ml-64 mt-6 md:mt-4">
      <AppHeader />

      <main class="flex-1 p-6 ">
        <slot />
      </main>

      <AppFooter />
    </div>
  </div>
</template>

<script setup lang="ts">
import SideBox from '~/components/common/SideBox.vue';
</script>
