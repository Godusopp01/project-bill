<template>
  <div class="px-4 sm:px-6 lg:px-8">
    <div class="pr-0 sm:pr-6">
      <div class="p-4">
        <ConfirmModal
          v-if="showDelete"
          title="Are you sure Delete?"
          confirm-text="Yes"
          cancel-text="No"
          @confirm="handleConfirm"
          @cancel="showDelete = false"
        />
      </div>

      <div class="w-full mt-4 rounded-lg shadow-lg overflow-x-auto sm:mx-0">
        <div
          class="bg-white shadow-[0] flex flex-col min-h-[340px] sm:min-h-[430px]"
        >
          <!-- Header -->
          <div
            class="grid grid-cols-[0.7fr_1.5fr_1.5fr_1.5fr_0.5fr] sm:grid-cols-[1fr_2fr_2fr_2fr_1fr] bg-[#F4EFEF] rounded-lg mb-2 whitespace-nowrap"
          >
            <div
              class="p-2 sm:p-3 border border-[#0000002B] border-x-0 border-l rounded-l-lg font-normal text-center text-sm sm:text-base"
            >
              ID
            </div>
            <div
              class="p-2 sm:p-3 border border-[#0000002B] border-x-0 font-normal text-center text-sm sm:text-base"
            >
              NAME
            </div>
            <div
              class="p-2 sm:p-3 border border-[#0000002B] border-x-0 font-normal text-center text-sm sm:text-base"
            >
              AMOUNT
            </div>
            <div
              class="p-2 sm:p-3 border border-[#0000002B] border-x-0 font-normal text-center text-sm sm:text-base"
            >
              DUEDATE
            </div>
            <div
              class="p-2 sm:p-3 border border-[#0000002B] border-x-0 font-normal text-center text-sm sm:text-base border-r rounded-r-lg"
            >
              STATUS
            </div>
          </div>

          <!-- Rows -->
          <div class="p-1 pb-2 flex-1 overflow-y-auto">
            <div v-if="loading">
              <SkeletonRow
                v-for="i in itemsPerPage"
                :key="i"
                :colCount="4"
                :icon="false"
                grid-cols="grid-cols-[0.7fr_1.5fr_1.5fr_1.5fr] sm:grid-cols-[1fr_2fr_2fr_2fr]"
              />
            </div>
            <div v-else>
              <div
                v-if="!paginatedBills || paginatedBills.length === 0"
                class="flex justify-center items-center h-full text-gray-500 mt-12"
              >
                ไม่มีรายการ
              </div>
              <div
                v-else
                v-for="bill in paginatedBills"
                :key="bill.id"
                class="grid grid-cols-[0.7fr_1.5fr_1.5fr_1.5fr_0.5fr] sm:grid-cols-[1fr_2fr_2fr_2fr_1fr] gap-0 bg-white border border-gray-200 text-center whitespace-nowrap rounded-md"
              >
                <div
                  class="p-2 sm:p-3 border-gray-200 text-[#519BDD] flex justify-center items-center text-sm sm:text-base"
                >
                  {{ bill.id }}
                </div>
                <div
                  class="p-2 sm:p-3 border-gray-200 flex justify-center items-center text-sm sm:text-base"
                >
                  {{ bill.name }}
                </div>
                <div
                  class="p-2 sm:p-3 border-gray-200 flex justify-center items-center text-sm sm:text-base"
                >
                  THB {{ bill.amount }}
                </div>
                <div
                  class="p-2 sm:p-3 border-gray-200 text-[#00000047] flex justify-center items-center text-sm sm:text-base"
                >
                  {{ bill.duedate }}
                </div>
                <div
                  class="p-2 sm:p-3 capitalize flex justify-center items-center"
                >
                  <span
                    class="w-fit py-1 px-4 sm:px-6 rounded-md text-sm sm:text-base"
                    :class="[BG_STATUS[bill.status]]"
                  >
                    {{ Text_STATUS[bill.status] }}
                  </span>
                </div>
                <!-- <div class="p-1 flex justify-center items-center">
                  <button
                    @click="$router.push(`/bill-list/editBill/${bill.id}`)"
                    class="bg-[#519BDD91] p-1 rounded-sm hover:scale-110 transition"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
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
                </div> -->
              </div>
            </div>
          </div>
          <!-- Pagintaoin-->
          <div v-if="!paginatedBills || paginatedBills.length === 0"></div>
          <div v-else class="mt-auto pb-1 sm:pb-2">
            <div class="flex justify-center">
              <Pagination
                id="PaginationBill"
                :currentPage="currentPage"
                :maxPagesTotal="5"
                :totalPage="totalPages"
                @update:page="handlePageChange"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      class="flex flex-col md:flex-row w-full justify-between gap-8 pr-0 sm:pr-6 mt-6"
    >
      <!-- Draft -->
      <div class="w-full">
        <div
          class="bg-white rounded-lg shadow-md overflow-x-auto flex flex-col min-h-[365px]"
        >
          <!-- Header -->
          <div
            class="grid grid-cols-[1fr_2fr_1.5fr] bg-[#F7F2F2] rounded-lg whitespace-nowrap"
          >
            <div
              class="p-2 sm:p-3 rounded-l-lg font-normal text-center text-sm sm:text-base"
            >
              ID
            </div>
            <div
              class="p-2 sm:p-3 font-normal text-center text-sm sm:text-base"
            >
              Name
            </div>
            <div
              class="p-2 sm:p-3 font-normal text-center text-sm sm:text-base"
            >
              Status
            </div>
          </div>

          <!-- Body -->
          <div class="flex-1 p-1 pb-2 overflow-y-auto">
            <!-- Loading -->
            <template v-if="loading">
              <SkeletonRow
                v-for="i in draftItemsPerPage"
                :key="i"
                :colCount="2"
                :icon="true"
                :grid-cols="'grid-cols-[1fr_2fr_1fr]'"
              />
            </template>

            <!-- Empty -->
            <div
              v-else-if="!Example || Example.length === 0"
              class="flex justify-center items-center h-full text-gray-500 mt-12"
            >
              ไม่มีรายการ
            </div>

            <!-- Data -->
            <template v-else>
              <div
                v-for="bill in paginatedDraft"
                :key="bill.id"
                class="grid grid-cols-[1fr_2fr_1.5fr] gap-0 bg-white border-b border-gray-200 text-center whitespace-nowrap"
              >
                <div
                  class="p-2 sm:p-1 border-gray-200 text-[#519BDD] flex justify-center items-center text-sm sm:text-base"
                >
                  {{ bill.id }}
                </div>
                <div
                  class="p-2 sm:p-1 border-gray-200 flex justify-center items-center text-sm sm:text-base"
                >
                  {{ bill.name }}
                </div>
                <div
                  class="p-2 sm:p-2 capitalize flex justify-center items-center gap-2"
                >
                  <span
                    class="w-fit py-1 px-4 sm:px-6 rounded-md text-sm sm:text-base"
                    :class="[BG_STATUS[bill.status]]"
                  >
                    {{ bill.status }}
                  </span>
                  <button
                    @click="$router.push(`/bill-draft/${bill.id}`)"
                    class="bg-[#519BDD91] p-1 rounded-sm hover:scale-110 transition"
                  >
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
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
                </div>
              </div>
            </template>
          </div>

          <!-- Pagination -->
          <div v-if="Example.length > 0" class="mt-auto pt-1 px-4 pb-2">
            <div class="flex justify-center">
              <Pagination
                id="PaginationDraft"
                :currentPage="draftCurrentPage"
                :maxPagesTotal="5"
                :totalPage="draftTotalPages"
                @update:page="handleDraftPageChange"
              />
            </div>
          </div>
        </div>
      </div>
      <!-- Checked Bills -->

      <div class="w-full">
        <div
          class="bg-white rounded-lg shadow-md overflow-x-auto flex flex-col min-h-[365px]"
        >
          <!-- Title -->
          <p class="font-extrabold text-md px-4 py-2">บิลที่ตรวจสอบแล้ว</p>

          <!-- Body -->
          <div class="flex-1 overflow-y-auto">
            <!-- Loading -->
            <template v-if="loading">
              <SkeletonRow
                v-for="i in checkedItemsPerPage"
                :key="i"
                :colCount="4"
                :icon="true"
                :grid-cols="'grid-cols-[1fr_2fr_2fr_2fr_1fr]'"
              />
            </template>

            <!-- Empty -->
            <div
              v-else-if="!DeleteList || DeleteList.length === 0"
              class="flex justify-center items-center h-full text-gray-500 mt-16"
            >
              ไม่มีรายการ
            </div>

            <!-- Data -->
            <template v-else>
              <div
                v-for="bill in paginatedChecked"
                :key="bill.id"
                class="grid grid-cols-[1fr_2fr_2fr_2fr_1fr] gap-0 bg-white border-b border-gray-200 text-center whitespace-nowrap"
              >
                <div
                  class="p-2 sm:p-3 border-gray-200 flex justify-center items-center text-sm sm:text-base"
                  :class="TextColor_STATUS[bill.status]"
                >
                  {{ bill.id }}
                </div>
                <div
                  class="p-2 sm:p-3 border-gray-200 flex justify-center items-center text-sm sm:text-base"
                >
                  {{ bill.name }}
                </div>
                <div
                  class="p-2 sm:p-3 border-gray-200 flex justify-center items-center text-sm sm:text-base"
                >
                  THB{{ bill.amount }}
                </div>
                <div
                  class="p-2 sm:p-3 capitalize flex justify-center items-center"
                >
                  <span
                    class="w-fit py-0.5 px-2 sm:px-4 rounded-md text-sm sm:text-base"
                    :class="[BG_STATUS[bill.status]]"
                  >
                    {{ bill.status }}
                  </span>
                </div>
                <div class="p-1 flex justify-center items-center">
                  <button
                    v-if="bill.status.toLowerCase() === 'reject'"
                    id="deletebill"
                    @click="handleDelete(bill.id)"
                    class="bg-[#FF0105] p-1 rounded-sm hover:scale-110 transition"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 1024 1024"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill="#fff"
                        d="M352 192V95.936a32 32 0 0 1 32-32h256a32 32 0 0 1 32 32V192h256a32 32 0 1 1 0 64H96a32 32 0 0 1 0-64h256zm64 0h192v-64H416v64zM192 960a32 32 0 0 1-32-32V256h704v672a32 32 0 0 1-32 32H192zm224-192a32 32 0 0 0 32-32V416a32 32 0 0 0-64 0v320a32 32 0 0 0 32 32zm192 0a32 32 0 0 0 32-32V416a32 32 0 0 0-64 0v320a32 32 0 0 0 32 32z"
                      />
                    </svg>
                  </button>
                  <button
                    v-else
                    id="buttonViewbill"
                    @click="$router.push(`/bill-list/editBill/${bill.id}`)"
                    class="bg-[#519BDD91] p-1 rounded-sm hover:scale-110 transition"
                    title="ดูตัวอย่าง"
                  >
                    <svg
                      fill="#519BDD"
                      width="20"
                      height="20"
                      viewBox="0 0 52 52"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M51.8,25.1C47.1,15.6,37.3,9,26,9S4.9,15.6,0.2,25.1c-0.3,0.6-0.3,1.3,0,1.8C4.9,36.4,14.7,43,26,43 s21.1-6.6,25.8-16.1C52.1,26.3,52.1,25.7,51.8,25.1z M26,37c-6.1,0-11-4.9-11-11s4.9-11,11-11s11,4.9,11,11S32.1,37,26,37z"
                      />
                      <path
                        d="M26,19c-3.9,0-7,3.1-7,7s3.1,7,7,7s7-3.1,7-7S29.9,19,26,19z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </template>
          </div>

          <!-- Pagination -->
          <div
            v-if="DeleteList.length > checkedItemsPerPage"
            class="mt-auto  pt-1 px-4 pb-2"
          >
            <div class="flex justify-center">
              <Pagination
                id="PaginationCheckBill"
                :currentPage="checkedCurrentPage"
                :maxPagesTotal="5"
                :totalPage="checkedTotalPages"
                @update:page="handleCheckedPageChange"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

import { BG_STATUS, TextColor_STATUS } from "~/constants/statusColor";
import Pagination from "~/components/common/Pagination.vue";
import ConfirmModal from "~/components/Modal/ConfirmModal.vue";
import { useBillsStore } from "#imports";
import dayjs from "dayjs";
import type { BillUI } from "~/types/bill";
import SkeletonRow from "~/components/common/SkeletonRow.vue";
import { Text_STATUS } from "~/constants/statusColor";
const loading = ref(false);
const rowHeight = 62;
const billsStore = useBillsStore();
const delete_Id = ref<number | null>(null);
const getDataBills = async () => {
  loading.value = true;
  const res = await billsStore.getAllBills({
    page: 1,
    findAll: true,
  });
  if (res && Array.isArray(res)) {
    bills.value = res.map((item) => ({
      id: item.id,
      name: item.title,
      amount: Number(item.amount),
      duedate: item.created_at
        ? dayjs(item.created_at).format("YYYY-MM-DD")
        : dayjs().format("YYYY-MM-DD"),
      status:
        item.status === "รอดำเนินการ"
          ? "Pending"
          : item.status === "จ่ายแล้ว"
          ? "Paid"
          : item.status === "จ่ายล่าช้า"
          ? "Late"
          : item.status === "ฉบับร่าง"
          ? "Draft"
          : item.status === "ผ่าน"
          ? "Checking"
          : item.status === "ปฎิเสธ"
          ? "REJECT"
          : "Pending",
    }));
    loading.value = false;
  } else {
    bills.value = [];
    loading.value = false;
  }
};
onMounted(async () => {
  await getDataBills();
});

const draftCurrentPage = ref(1);
const draftItemsPerPage = 5;

const draftTotalPages = computed(() =>
  Math.ceil(Example.value.length / draftItemsPerPage)
);

const paginatedDraft = computed(() => {
  const start = (draftCurrentPage.value - 1) * draftItemsPerPage;
  return Example.value.slice(start, start + draftItemsPerPage);
});

const handleDraftPageChange = (page: number) => {
  draftCurrentPage.value = page;
};

const checkedCurrentPage = ref(1);
const checkedItemsPerPage = 5;

const checkedTotalPages = computed(() =>
  Math.ceil(DeleteList.value.length / checkedItemsPerPage)
);

const paginatedChecked = computed(() => {
  const start = (checkedCurrentPage.value - 1) * checkedItemsPerPage;
  return DeleteList.value.slice(start, start + checkedItemsPerPage);
});

const handleCheckedPageChange = (page: number) => {
  checkedCurrentPage.value = page;
};


const bills = ref<BillUI[]>([]);
const Example = computed(() =>
  bills.value.filter((bill) => bill.status === "Draft")
);
const DeleteList = computed(() =>
  bills.value.filter(
    (bill) => bill.status == "Checking" || bill.status == "REJECT"
  )
);
const billList = computed(() =>
  bills.value.filter(
    (bill) =>
      bill.status == "Pending" || bill.status == "Late" || bill.status == "Paid"
  )
);
const showDelete = ref(false);
const currentPage = ref(1);
const itemsPerPage = 5;

const totalPages = computed(() =>
  Math.ceil(billList.value.length / itemsPerPage)
);

const paginatedBills = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  return billList.value.slice(start, start + itemsPerPage);
});

const handlePageChange = (page: number) => {
  currentPage.value = page;
};
const handleConfirm = async (id: number) => {
  if (!delete_Id.value) return;
  const result = await billsStore.Bill_Delete(delete_Id.value);
  if (result) {
    await getDataBills();
  } else {
  }
  showDelete.value = false;
};
const handleDelete = async (id: number) => {
  delete_Id.value = id;
  showDelete.value = true;
};
</script>

<style scoped></style>
