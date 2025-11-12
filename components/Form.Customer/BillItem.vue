<template>
  <div class="space-y-3 max-h-[500px] overflow-y-auto pr-2">
    <div v-if="loading" class="text-sm text-gray-500">กำลังโหลดข้อมูล...</div>
    <div v-if="error" class="text-sm text-red-500">{{ error }}</div>

    <div
      v-for="bill in filteredBills"
      :key="bill.id"
      class="bg-white p-4 rounded-lg shadow-md flex items-center gap-4"
    >
      <span
        class="h-3 w-3 rounded-full flex-shrink-0"
        :class="getStatusColor(bill.status)"
      ></span>

      <div class="flex-grow">
        <p class="font-semibold text-gray-800">{{ bill.name_bill }}</p>
        <p class="text-xs text-gray-400">{{ formatDate(bill.created_at) }}</p>
      </div>

      <p class="font-semibold text-gray-700">{{ formatPrice(bill.sum_total) }}</p>

        <NuxtLink to="/customers/edit/view">
      <button
        id = "view"
        @click="viewDetail(bill)"
        class="px-4 py-1 bg-gray-200 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-300"
      >
        VIEW
      </button>
      </NuxtLink>
    </div>

    <div v-if="!loading && filteredBills.length === 0" class="text-sm text-gray-400">
      ไม่พบบิลของลูกค้ารายนี้
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, watch } from "vue";
import axios from "axios";

const props = defineProps<{ customerId: number }>();

const bills = ref<any[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);

const allowedStatuses = ["จ่ายแล้ว", "รอดำเนินการ", "จ่ายล่าช้า"];


async function fetchAllBills() {
  if (!props.customerId) {
    bills.value = [];
    console.warn("ไม่มี customerId");
    return;
  }

  loading.value = true;
  error.value = null;

  try {
    const token =
      localStorage.getItem("authToken") || sessionStorage.getItem("authToken");
    if (!token) throw new Error("ไม่มีสิทธิ์การเข้าถึง");

    let allBills: any[] = [];
    let page = 1;
    const limit = 50; 
    while (true) {
      const res = await axios.get(
        `https://apiv2.detectivedocs.xyz/bills/findAll?page=${page}&limit=${limit}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const billsPage = res.data?.bill ?? [];
      allBills.push(...billsPage);

     
      if (billsPage.length < limit) break;
      page++;
    }

    console.log("ข้อมูลทั้งหมดจาก API:", allBills);

    bills.value = allBills.filter(
      (b: any) =>
        Number(b.customer_id) === Number(props.customerId) &&
        allowedStatuses.includes(b.status?.trim())
    );

    console.log("Filtered bills:", bills.value);
  } catch (err: any) {
    console.error("โหลดข้อมูลบิลไม่สำเร็จ:", err);
    error.value = err.message || "โหลดข้อมูลบิลไม่สำเร็จ";
    bills.value = [];
  } finally {
    loading.value = false;
  }
}

const filteredBills = computed(() => bills.value);


function getStatusColor(status: string | undefined) {
  switch (status?.trim()) {
    case "รอดำเนินการ":
      return "bg-yellow-400";
    case "จ่ายล่าช้า":
      return "bg-red-500";
    case "จ่ายแล้ว":
      return "bg-green-500";
    default:
      return "bg-gray-300";
  }
}

function formatPrice(amount: number | string) {
  const num = Number(amount);
  return isNaN(num) ? amount : `${num.toLocaleString()} ฿`;
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("th-TH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function viewDetail(bill: any) {
  console.log("ดูรายละเอียด:", bill);
}

onMounted(() => {
  fetchAllBills();
});

watch(
  () => props.customerId,
  () => fetchAllBills()
);
</script>