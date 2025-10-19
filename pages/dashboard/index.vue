<template>
  <div class="p-4">
        <ConfirmModal
      v-if="showLogout"
      title="Are you sure to logout?"
      confirm-text="Yes"
      cancel-text="No"
      @confirm="handleConfirm"
      @cancel="showLogout = false"
    />
    <div > 
      <div class="flex justify-between items-center">
        <SearchInput />
        <div class="flex items-center gap-16 p-2">
          <div class="flex gap-3 items-center">
            <div class="rounded-full bg-[#D9D9D9] w-10 h-10"></div>
            <h1 class="font-medium">USER</h1>
          </div>
          <button
            @click="Logout"
            class="bg-[#E64B4B] text-sm text-white rounded-md px-1 py-0.5"
          >
            LOG OUT
          </button>
        </div>
      </div>
      <h1 class="text-3xl mt-6">Overview</h1>
      <div class="mt-4 flex flex-col md:flex-row gap-4 pr-0 md:pr-6">

        <div class="flex-1 w-full">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <OverallCard
              title="All Bills"
              :value="stats.total"
              :percent="stats.totalPercent"
            />
            <OverallCard
              title="Paid"
              :value="stats.total"
              :percent="stats.totalPercent"
            />
            <OverallCard
              title="PENDING"
              :value="stats.total"
              :percent="stats.totalPercent"
            />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            <SummaryCard
              title="PAID"
              :count="Summary.count"
              color="#22c55e"
              @click="handleAllBillPAID"
            />
            <SummaryCard
              title="LATED"
              :count="Summary.count"
              color="#FF0105"
              @click="handleAllBillLATED"
            />
            <SummaryCard
              title="PENDING"
              :count="Summary.count"
              color="#E5C02F"
              @click="handleAllBillPENDING"
            /> 
          </div>
        </div>
        <div class="w-full md:w-1/3 bg-[#F4EFEF] p-4 shadow-md shadow-black/25 rounded-lg mt-4 md:mt-0">
          <div>
            <h1 class="text-[#71717A]">CHART</h1>
            <div class="flex justify-center">
              <ClientOnly>
                <div class="w-full h-40 sm:h-50  max-w-full">
                  <Doughnut :data="chartData" :options="chartOptions" />
                </div>
              </ClientOnly>
            </div>

          </div>
        </div>
      </div>
      <div class="container mt-4 flex justify-between pr-6 items-end">
        <div
          class="flex gap-2 border-b border-gray-300 mb-4 justify-between w-full max-w-5xl"
        >
          <button
            v-for="tab in tabs"
            :key="tab"
            @click="setActiveTab(tab)"
            class="pb-2 font-medium text-black max-w-40 flex-1 text-center px-1 flex justify-center gap-2 items-center"
            :class="[
              activeTab === tab
                ? `border-b-2 ${tabColors[tab]} `
                : 'text-black',
            ]"
          >
            {{ tab }}
            <span
              class="px-4 py-0.5 rounded-md text-xs font-bold"
              :class="badgeColors[tab]"
            >
              {{ tabCounts[tab] }}
            </span>
          </button>
        </div>
        <div>
          <ActionButton  label="ADD" variant="add" @click="handleAddBill"/>
        </div>
      </div>

      <div class="pr-6">
        <div class="w-full mt-4 flex flex-col gap-3 ">
          <!-- Header -->
          <div
            class="grid grid-cols-[1fr_2fr_2fr_2fr_2fr_1fr] bg-[#E8DED0] rounded-lg "
          >
            <div
              class="p-3 border border-[#0000002B] border-x-0 border-l-1 rounded-l-lg font-normal text-center"
            >
              ID
            </div>
            <div
              class="p-3 border border-[#0000002B] border-x-0 font-normal text-center"
            >
              NAME
            </div>
            <div
              class="p-3 border border-[#0000002B] border-x-0 font-normal text-center"
            >
              AMOUNT
            </div>
            <div
              class="p-3 border border-[#0000002B] border-x-0 font-normal text-center"
            >
              DUEDATE
            </div>
            <div
              class="p-3 border border-[#0000002B] border-x-0 font-normal text-center"
            >
              STATUS
            </div>
            <div
              class="p-3 border border-[#0000002B] border-x-0 border-r-1 rounded-r-lg"
            ></div>
           
          </div>

          <!-- Rows -->
          <div
            v-for="bill in filteredBills"
            :key="bill.id"
            class="grid grid-cols-[1fr_2fr_2fr_2fr_2fr_1fr] gap-0 bg-white rounded-lg shadow-md border border-gray-200 text-center "
          >
            <div class="p-3 border-gray-200 text-[#519BDD] text-center  flex justify-center items-center">{{ bill.id }}</div>
            <div class="p-3 border-gray-200 flex justify-center items-center">{{ bill.name }} </div>
            <div class="p-3 border-gray-200 flex justify-center items-center">THB {{ bill.amount }}</div>
            <div class="p-3 border-gray-200 text-[#00000047] flex justify-center items-center">
              {{ bill.duedate }}
            </div> 
            <div class="p-3 capitalize flex justify-center items-center">
              <h1 class="w-fit py-1 px-6 rounded-md" :class="[bgstatus[bill.status]]">
                {{ bill.status }}
              </h1>
            </div>
            <div class="p-1 flex justify-center items-center">
              <button @click="$router.push(`/dashboard/editbill/${bill.id}`)" class="bg-[#519BDD91] p-1 rounded-sm">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="cursor-pointer hover:scale-110 transition-transform"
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
        </div>
      </div>
    </div>
  </div>
</template>
 
<script setup lang="ts">
import SideBox from "~/components/common/SideBox.vue";
import SearchInput from "~/components/ui/SearchInput.vue";
import OverallCard from "~/components/ui/OverallCard.vue";
import SummaryCard from "~/components/ui/SummaryCard.vue";
import ActionButton from "~/components/ui/ActionButton.vue";
import { Doughnut } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement, CategoryScale } from 'chart.js'
import ConfirmModal from "~/components/Modal/ConfirmModal.vue";
defineEmits(['add'])

type TabType = "All BILL" | "Paid" | "Pending" | "Late";

ChartJS.register(Title, Tooltip, Legend, ArcElement, CategoryScale)
const activeTab = ref("All BILL");
const tabs: TabType[] = ["All BILL", "Paid", "Pending", "Late"];
const showLogout =ref(false)
const bills = [
  { id: 1, name: "Internet", amount: 200, duedate: "Oct 08", status: "Paid" },
  {
    id: 2,
    name: "Internet",
    amount: 200,
    duedate: "Oct 08",
    status: "Pending",
  },
  { id: 3, name: "Internet", amount: 300, duedate: "Oct 08", status: "Late" },
  { id: 4, name: "Internet", amount: 200, duedate: "Oct 08", status: "Paid" },
  { id: 5, name: "Internet", amount: 200, duedate: "Oct 08", status: "Paid" },
];


const filteredBills = computed(() => {
  if (activeTab.value === "All BILL") return bills;
  return bills.filter((b) => (b.status.toLowerCase() == activeTab.value.toLowerCase()));
});

const statusCount = computed(() => ({
  Paid: filteredBills.value.filter(b => b.status.toLowerCase() === 'paid').length,
  Pending: filteredBills.value.filter(b => b.status.toLowerCase() === 'pending').length,
  Lated: filteredBills.value.filter(b => b.status.toLowerCase() === 'late').length
}))

const chartData = computed(() => ({
  labels: ['PAID', 'PENDING', 'LATED'],
  datasets: [
    {
      data: Object.values(statusCount.value), 
      backgroundColor: ['#22C55E', '#E5C02FAD', '#DD5151'], 
    }
  ]
}))



const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  elements: {
    arc: {
      borderWidth: 3, 
      borderColor: '#F9F7F5' 
    }
  },
  cutout: '73%', 
  plugins: {
    legend: {
      display: true, 
      position: 'right', 
      labels: {
        usePointStyle: true, 
        padding: 25,
        pointStyle: 'rect', 
        boxWidth: 50, 
        boxHeight: 50,
        font: {
          size: 14, 
        },
      }
    },
    tooltip: {
      enabled: true 
    }
  }
}

const stats = ref({
  total: 1000,
  paid: 0,
  totalPercent: 36,
});
const Summary = ref({
  count: 2,
});



const tabCounts: Record<TabType, number> = {
  "All BILL": 12,
  Paid: 8,
  Pending: 10,
  Late: 2,
};



const setActiveTab = (tab: string) => {
  activeTab.value = tab;
};


const tabColors: Record<string, string> = {
  "All BILL": "border-[#519BDD]",
  Paid: "border-[#22C55E]",
  Pending: "border-[#E5C02F]",
  Late: "border-[#FF0105]",
};
const badgeColors: Record<string, string> = {
  "All BILL": "bg-[#85CBF0] text-[#519BDD]",
  Paid: "bg-[#38E84D8C]/50 text-[#2DA849]",
  Pending: "bg-[#E5C02F66]/40 text-[#EC780CAD]/50",
  Late: "bg-[#FF010524]/75 text-[#FF0105]",
};
const bgstatus: Record<string, string> = {
  Paid: "bg-[#2DA84987] text-[#13802C]",
  Pending: "bg-[#E5C02F80] text-[#B6B644]",
  Late: "bg-[#A82D2D87] text-[#9C191B]",
};

const handleAllBillPAID = () => {
  activeTab.value = 'Paid';
  console.log(" กดดูบิลจ่ายทั้งหมด");
};
const handleAllBillLATED = () => {
  activeTab.value = 'Late';
  console.log(" กดดูบิลค้างจ่ายทั้งหมด");
};
const handleAllBillPENDING = () => {
  activeTab.value = 'Pending';
  console.log(" กดดูบิลรอจ่ายทั้งหมด");
};
const handleAddBill= () => {
  console.log(" เพิ่ม");
};
const Logout = () =>{
  showLogout.value=true
}
const handleConfirm = () => { 
  //remove token and logout
  console.log("Confirmed logut!")
  showLogout.value = false
}
</script>
