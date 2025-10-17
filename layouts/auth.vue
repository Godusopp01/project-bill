<!-- ใช้สำหรับหน้า Login กับ Register (ไม่มี sidebar)-->

<template>
  <div class="min-h-screen bg-[#F5E9D9]">
    <main class="w-full ">
      <slot />
    </main>
  </div>
</template>

<!--
วิธีใช้ 
<script setup lang="ts">

definePageMeta({
  layout: 'auth'   <----
})

</script>

<template>
  <form>
    ฟอร์ม 
  </form>
</template>

-->