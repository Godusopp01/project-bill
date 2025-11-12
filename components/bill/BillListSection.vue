<template>
  <section class="bg-white p-2 rounded-xl">
    
      <!-- Section Title -->
      <div class="w-full flex justify-center mb-2 mt-2  min-h-9">
        <div v-if="title" class="rounded-lg px-3 py-1 text-sm sm:text-base border-[1.5px] ">
          {{ title }}
        </div>
      </div>

      <DataList
        :items="items"
        :columns="columns"
        :loading="loading"
        :skeleton-rows="pageSize"
        grid-cols="grid-cols-[0.6fr_2fr_1.5fr] " 
        :pagination="true"
        v-model:page="pageSync"
        :page-size="pageSize"
        :show-header="false"
        empty-text="ไม่มีรายการ"  
        :row-class="'bg-white '"
        :row-hover-class="variantRowHover"
        :min-height="minheight"
        >
        
        <!-- ID -->
        <template #cell-id="{ value }">
          <span class="text-[#519BDD]">{{ value }}</span>
        </template>

        <!-- name -->
        <template #cell-name="{ item }">
            <div class="flex flex-col">
            <div class="font-medium  w-full text-left">{{ item.name }}</div>
                <div v-if="item.type_bill" class="text-sm text-start text-black/40 font-medium">type : {{ item.type_bill }}</div>
            </div>
          
        </template>

        
        <template #cell-amount="{ value }">
        <span class="hidden">{{ value }}</span>
        </template>
>
        <template #cell-duedate="{ value }">
        <span class="hidden">{{ value }}</span>
        </template>
  

        <template #cell-status="{ item }">
          <div class="flex justify-center items-center gap-2">
            <StatusPill
             class="p"
              :text="item.status"
              :colorClass="BG_STATUS[item.status] || 'bg-gray-200 text-gray-700 '"
            />
      
            <button v-if="variant === 'draft' || variant === 'checking'"
                    @click="$emit('open', item  as BillUI)"
                    class="bg-[#519BDD91] p-1 rounded-sm hover:scale-110 transition cursor-pointer"
                    :aria-label="variant === 'draft' ? 'เปิดฉบับร่าง' : 'เปิดรายการตรวจสอบ'">
              <svg width="22" height="22" viewBox="0 0 16 16" fill="none"
                   xmlns="http://www.w3.org/2000/svg">
                <path d="M8.29289 3.70711L1 11V15H5L12.2929 7.70711L8.29289 3.70711Z" fill="#519BDD"/>
                <path d="M9.70711 2.29289L13.7071 6.29289L15.1716 4.82843C15.702 4.29799 16 3.57857 16 2.82843C16 1.26633 14.7337 0 13.1716 0C12.4214 0 11.702 0.297995 11.1716 0.828428L9.70711 2.29289Z" fill="#63a6e0"/>
              </svg>
            </button>

            <button v-else-if="variant === 'reject'"
                    @click="$emit('delete', item as BillUI)"
                    class="bg-[#FF01059C]/55 hover:scale-110  text-red-600 p-1 rounded-sm transition  cursor-pointer"
                    aria-label="ลบรายการที่ถูกปฏิเสธ">
                <div class="h-6 w-6 ">
                    -
                </div>
            </button>
          </div>
        </template>
      </DataList>
   
  </section>
</template>

<script setup lang="ts">
import DataList, { type Column } from '~/components/common/DataList.vue'
import StatusPill from '~/components/bill/StatusPill.vue'
import { BG_STATUS } from '~/constants/statusColor'
import type { BillUI } from '~/types/bill'

 const props = withDefaults(defineProps<{
   title?: string
   variant: 'draft' | 'checking' | 'reject'
   items: BillUI[]
   loading?: boolean
   page?: number
   pageSize?: number
   hover?:string
   minheight?:number;
 }>(), {
   loading: false,
   page: 1,
   pageSize: 5
 })


const emit = defineEmits<{
  (e: 'update:page', value: number): void
  (e: 'open', item: BillUI): void
  (e: 'edit', item: BillUI): void
  (e: 'delete', item: BillUI): void
}>()

const pageSync = computed({
  get: () => props.page,
  set: (v: number) => emit('update:page', v)
})




 const columns = computed<Column[]>(() => [
   { key: 'id', label: 'ID', align: 'center', cellClass: 'text-[#519BDD]' },
     { key: 'name', label: 'Name', align: 'left',cellClass: 'justify-start' },
   { key: 'status', label: 'Status', align: 'center' }
 ])





const variantRowHover = computed(() => {
  switch (props.variant) {
    case 'checking':
      return 'hover:bg-[#CFFFE0] hover:shadow-sm'
    case 'reject':
      return 'hover:bg-[#FFBCBC] hover:shadow-sm'
    default: 
      return 'hover:bg-[#D8EDFF] hover:shadow-sm'
  }
}) 

</script>