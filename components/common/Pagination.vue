<template>
  <nav class="flex justify-center my-2" aria-label="Pagination">
    <ul class="inline-flex items-center -space-x-px text-sm">
      <li>
        <button
          :disabled="currentPage === 1"
          @click="goToPage(currentPage - 1)"
          class="flex items-center justify-center h-8 px-3 leading-tight border rounded-s-lg 
                 text-gray-500 bg-white border-[#00000069] hover:bg-gray-100 hover:text-gray-700 
                 disabled:opacity-50 disabled:cursor-not-allowed">
          <
        </button>
      </li>
      <li v-for="page in pages" :key="page">
        <button
          @click="goToPage(page)"
          :class="{
            'z-10 text-[#519BDDC2] bg-blue-50 border-[#519BDDC2]': page === currentPage,
            'text-gray-500 bg-white border-[#00000069] hover:bg-gray-100 hover:text-gray-700': page !== currentPage,
          }"
          class="flex items-center justify-center h-8  px-3 leading-tight border">
          {{ page }}
        </button>
      </li>

      <li>
        <button
          :disabled="currentPage === totalPage"
          @click="goToPage(currentPage + 1)"
          class="flex items-center justify-center  h-8  px-3 leading-tight border rounded-e-lg
                 text-gray-500 bg-white border-[#00000069] hover:bg-gray-100 hover:text-gray-700
                 disabled:opacity-50 disabled:cursor-not-allowed">
          >
        </button>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  currentPage: { type: Number, required: true },
  totalPage: { type: Number, required: true },
  maxPagesTotal: { type: Number, default: 5 },
})

const emit = defineEmits(['update:page'])


const pages = computed(() => {
  const half = Math.floor(props.maxPagesTotal / 2)
  let start = props.currentPage - half
  let end = props.currentPage + half

  if (start < 1) {
    start = 1
    end = Math.min(props.maxPagesTotal, props.totalPage)
  }

  if (end > props.totalPage) {
    end = props.totalPage
    start = Math.max(1, end - props.maxPagesTotal + 1)
  }

  return Array.from({ length: end - start + 1 }, (_, i) => start + i)
})

const goToPage = (page: number) => {
  if (page >= 1 && page <= props.totalPage && page !== props.currentPage) {
    emit('update:page', page)
  }
}
</script>
