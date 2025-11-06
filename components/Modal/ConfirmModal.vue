<template>
    <teleport to="body">
  <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
 
    <div class="bg-white rounded-lg shadow-[0_4px_4px_#00000040] w-[90%] max-w-md p-6 animate-fadeIn">
      <h2 class="text-3xl font-normal text-gray-800 mb-2 text-center">{{ title }}</h2>
      <p class="text-gray-600 mb-6">{{ message }}</p>

     
      <div class="flex justify-center gap-6 p-6">
        <button
          @click="$emit('cancel')"
          class="px-10 py-3 bg-[#F34E4E] text-white shadow-[0_4px_4px_#00000040]   rounded-md  hover:bg-[#b93f3f]transition"
        >
          {{ cancelText }}
        </button>
        <button
          @click="$emit('confirm')"
          class="px-10 py-3 bg-[#22C55E] text-white shadow-[0_4px_4px_#00000040] rounded-md hover:bg-[#22a752] transition"
        >
          {{ confirmText }}
        </button>
      </div>
    </div>
  </div>
  </teleport>
</template>

<script setup lang="ts">
defineProps({
  title: {
    type: String,
    default: "ยืนยันการทำรายการ",
  },
  message: {
    type: String,
    default: "",
  },
  confirmText: {
    type: String,
    default: "ยืนยัน",
  },
  cancelText: {
    type: String,
    default: "ยกเลิก",
  },
});
onMounted(() => {
  document.body.classList.add("overflow-hidden");
});

onUnmounted(() => {
  document.body.classList.remove("overflow-hidden");
});
</script>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
.animate-fadeIn {
  animation: fadeIn 0.2s ease-out;
}
</style>
