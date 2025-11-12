<template>
  <div class="px-4 sm:px-6 lg:px-8">
    <div class="">
      <div class="p-4">
        <ConfirmModal
          v-if="showDelete"
          title="Are you sure Delete?"
          confirm-text="Yes"
          cancel-text="No"
          @confirm="handleConfirmDelete"
          @cancel="showDelete = false"
        />
      </div>

      <div class="w-full mt-4 rounded-lg shadow-lg overflow-x-auto sm:mx-0">
        <div
          class="bg-white shadow-[0] flex flex-col min-h-[340px] sm:min-h-[430px]"
        >
          <!-- Header -->
          <div
            class="grid grid-cols-[0.7fr_1.5fr_1.5fr_1.5fr_0.5fr] sm:grid-cols-[1fr_2fr_2fr_1.5fr_2fr] bg-[#F4EFEF] rounded-lg mb-2 whitespace-nowrap"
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
                class="grid grid-cols-[0.7fr_1.5fr_1.5fr_1.5fr_0.5fr] sm:grid-cols-[1fr_2fr_2fr_1.5fr_2fr] gap-0 bg-white  text-center whitespace-nowrap rounded-md"
              >
                <div
                  class="p-2 sm:p-3  text-[#519BDD] flex justify-center items-center text-sm sm:text-base"
                >
                  {{ bill.id }}
                </div>
                <div
                  class="p-2 sm:p-3 flex justify-center items-center text-sm sm:text-base"
                >
                  {{ bill.name }}
                </div>
                <div
                  class="p-2 sm:p-3  flex justify-center items-center text-sm sm:text-base"
                >
                  THB {{ bill.amount }}
                </div>
                <div
                  class="p-2 sm:p-3  text-[#00000047] flex justify-center items-center text-sm sm:text-base"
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
    

    
    <!--Test-->
      <div class="mt-10 ">
        <div class="grid md:grid-cols-3 gap-4">
          <!-- Draft -->
          <BillListSection
            variant="draft"
            :items="draftList"
            :loading="loading"
            v-model:page="pageDraft"
            :page-size="4"
            @open="openDraft"
          />

          <!-- Checking -->
          <BillListSection
            title="Checking Bill"
            variant="checking"
            :items="checkingList"
            :loading="loading"
            v-model:page="pageChecking"
            :page-size="4"
            @open="openChecking"
           
          />

          <!-- Reject -->
          <BillListSection
            title="Reject Bill"
            variant="reject"
            :items="rejectList"
            :loading="loading"
            v-model:page="pageReject"
            :page-size="4"
            @delete="confirmDelete"
          />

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
import { useAuth } from "~/stores/useAuth";

const { user, logout } = useAuth();
const loading = ref(false);
const rowHeight = 62;
const billsStore = useBillsStore();
const delete_Id = ref<number | null>(null);
const router = useRouter();
let iziToast: any = null
const userId = user.value?.id;

const initToast = async () => {
  if (!iziToast) {
    const module = await import('izitoast')
    iziToast = module.default || module
    await import('izitoast/dist/css/iziToast.min.css')
  }
}

const getDataBills = async () => {
  loading.value = true;
  const res = await billsStore.getAllBills(userId);
  if (res && Array.isArray(res)) {
    console.log(res)
    bills.value = res.map((item) => ({
      id: item.id,
      name: item.name_bill,
      amount: Number(item.sum_total),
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
        type_bill: item.type_bill ?? 'ใบเสร็จบิล'
    }));
    loading.value = false;
  } else {
    bills.value = [];
    loading.value = false;
  }
};
onMounted(async () => {
  await initToast();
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


const draftList = computed(() =>
  bills.value.filter((b) => b.status === "Draft")
);
const checkingList = computed(() =>
  bills.value.filter((b) => b.status === "Checking")
);
const rejectList = computed(() =>
  bills.value.filter((b) => b.status === "REJECT")
);

/** Pages for each box */
const pageDraft = ref(1);
const pageChecking = ref(1);
const pageReject = ref(1);

function openDraft(item: BillUI) {
  router.push(`/bill-list/draft/${item.id}`);
}
function openChecking(item: BillUI) {
  router.push(`/bill-list/check-bill/${item.id}`);
}

/** Delete flow */
const deleteId = ref<number | string | null>(null);

function confirmDelete(item: BillUI) {
  deleteId.value = item.id;
  showDelete.value = true;
}

async function handleConfirmDelete() {
  if (!deleteId.value) return;
  const ok = await billsStore.Bill_Delete(deleteId.value as number);
  if (ok){
    await getDataBills();
        iziToast.success({
        title: 'ลบสำเร็จ!',
        message: 'บิลถูกลบแล้ว',
        position: 'topRight',
        timeout: 4000
      })

  } else{
    iziToast.error({
      title: 'ลบบิลไม่สำเร็จ',
      message: 'กรุณาลองใหม่อีกครั้ง',
      position: 'topRight'
    })

  }
  showDelete.value = false;
  deleteId.value = null;

}
</script>

<style scoped></style>
