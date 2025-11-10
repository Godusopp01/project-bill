<!-- components/common/DataList.vue -->
<template>
  <div class="w-full">
    <div
      class="rounded-xl  overflow-x-auto flex flex-col"
      :class="[minHeight ? `min-h-[${minHeight}px]` : 'min-h-[365px]']"
    >
      <!-- Header -->
      <div
        v-if="showHeader"
        class="grid bg-[#F7F2F2] rounded-lg whitespace-nowrap"
        :class="[gridCols ]"
      >
        <div
          v-for="col in columns"
          :key="String(col.key)"
          class="p-2 sm:p-3 font-normal text-center text-sm sm:text-base"
          :class="[col.headerClass, col.align ? alignClass(col.align) : '']"
        >
          <slot :name="`header-${String(col.key)}`">
            {{ col.label }}
          </slot>
        </div>
      </div>

      <!-- Body -->
      <div class="flex-1 p-1 pb-2 ">
        <!-- Loading -->
        <template v-if="loading">
          <SkeletonRow
            v-for="i in skeletonRows"
            :key="i"
            :colCount="columns.length"
            :icon="true"
            :grid-cols="gridCols"
          />
        </template>

        <!-- Empty -->
        <div
          v-else-if="!items || items.length === 0"
          class="flex justify-center items-center h-full text-gray-500 mt-12"
        >
          {{ emptyText }}
        </div>

        <!-- Data -->
        <template v-else>
          <div
            v-for="(item, idx) in pagedItems"
            :key="rowKey(item, idx)"
            class="grid gap-0    text-center whitespace-nowrap group transition duration-150 ease-in-out rounded-xl p-2"
            :class="[gridCols, rowClass, rowHoverClass]"
            
            >
            <template v-for="col in columns" :key="String(col.key)">
              <div
                class="p-2 sm:p-1 flex justify-center items-center text-sm sm:text-base"
                :class="[col.cellClass, col.align ? alignClass(col.align) : '']"
                @click="emit('row-click', item)"
              >
                <!-- cell slot per key -->
                <slot
                  :name="`cell-${String(col.key)}`"
                  :item="item"
                  :index="idx"
                  :value="(item as any)[col.key]"
                >
                  {{ (item as any)[col.key] }}
                </slot>
              </div>
            </template>
          </div>
        </template>
      </div>

      <!-- Pagination -->
      <div v-if="pagination" class="p-2">
        <Pagination
          :current-page="page"
          :total-page="totalPages"
          :max-pages-total="5"
          @update:page="onPageChange"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SkeletonRow from "~/components/common/SkeletonRow.vue";
import Pagination from "~/components/common/Pagination.vue";

type Align = "left" | "center" | "right";
type AnyRec = Record<string, any>;


export interface Column {
  key: string;
  label: string;
  headerClass?: string;
  cellClass?: string;
  align?: Align;
}

const props = withDefaults(
  defineProps<{
    items: AnyRec[];
    columns: Column[]; 
    loading?: boolean;
    gridCols?: string;
    emptyText?: string;
    skeletonRows?: number;
    minHeight?: number | null;

    rowClass?: string
    rowHoverClass?: string
    // Pagination
    pagination?: boolean;
    page?: number;
    pageSize?: number;
    rowKey?: (item: AnyRec, index: number) => string | number;
    showHeader?: boolean 
  }>(),
  {
    items: () => [],
    loading: false,
    gridCols: "grid-cols-[1fr_2fr_1.5fr]",
    emptyText: "ไม่มีรายการ",
    skeletonRows: 5,
    minHeight: 365,
    pagination: false,
    page: 1,
    pageSize: 5,
    rowKey: (item: AnyRec, idx: number) => item?.id ?? idx,
    showHeader: true ,
    rowClass: 'bg-white ',      
    rowHoverClass: 'hover:bg-gray-50 hover:shadow-sm'
  }
);

defineSlots<{
  [name: `cell-${string}`]: (ctx: {
    item: AnyRec;
    index: number;
    value: unknown;
  }) => any;
  [name: `header-${string}`]: (ctx: {}) => any;
}>();

const emit = defineEmits<{
  (e: "update:page", value: number): void;
  (e: "row-click", item: AnyRec): void;
}>();

const alignClass = (a: Align) =>
  a === "left" ? "text-left" : a === "right" ? "text-right" : "text-center";

const totalPages = computed(() => {
  if (!props.pagination) return 1;
  return Math.max(1, Math.ceil(props.items.length / (props.pageSize || 1)));
});

const pagedItems = computed(() => {
  if (!props.pagination) return props.items;
  const start = ((props.page || 1) - 1) * (props.pageSize || 5);
  return props.items.slice(start, start + (props.pageSize || 5));
});

function onPageChange(p: number) {
  emit("update:page", p);
}
</script>
