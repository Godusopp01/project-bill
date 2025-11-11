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
          <SearchInput
            id="SearchInput"
            placeholder="Type in to Search"
              v-model="searchInput"
              :items="bills"
              :getLabel="(b) => `${b.name} - THB ${b.amount} - ${formatDisplayDate(b.duedate)}`"
              @select="handleBillSelect"
              @clear="handleClearSearch"
              @input="(value) => searchInput = value"
            />
          <div class="flex items-center gap-16 p-2">
            <div class="flex gap-3 items-center">
              
              <h1 class="font-medium">{{ username || "User"}}</h1>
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
                id="AllBills"
                title="AllBillsCard"
                :value="stats.total"
              />
              <OverallCard
                id="Paid"
                title="PaidCard"
                :value="stats.paid"
                :percent="stats.totalPercent"
              />
              <OverallCard
                id="PendingCard"
                title="PENDING"
                :value="(totalAmount - paidAmount).toLocaleString()"
                :percent="stats.totalPercent !== undefined ? 100 - stats.totalPercent : undefined"              />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              <SummaryCard
                id="SummaryCard_PAID"
                title="PAID"
                :count="Summary.count.Paid"
                color="#22c55e"
                @click="handleAllBillPAID"
              />
              <SummaryCard
              id="SummaryCard_LATED"
                title="LATED"
                :count="Summary.count.Late"
                color="#FF0105"
                @click="handleAllBillLATED"
              />
              <SummaryCard
              id="SummaryCard_Pending"
                title="PENDING"
                :count="Summary.count.Pending"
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
                    <SkeletonDoughnut v-if="loading" />
                    <Doughnut v-else :data="chartData" :options="chartOptions" />
                  </div>
                </ClientOnly>
              </div>

            </div>
          </div>
        </div>
        <div class="container mt-4 flex justify-between pr-6 items-end">
          <div
            class="flex gap-2 border-b border-gray-300 mb-4 justify-between w-full max-w-5xl "
          >
            <button
              v-for="tab in tabs"
              :key="tab"
              :id="`tab-${tab}`"
              @click="setActiveTab(tab)"
              class="pb-2 font-medium text-black max-w-40 flex-1 text-center px-1 flex justify-center gap-2 items-center md:whitespace-nowrap"
              :class="[
                activeTab === tab
                  ? `border-b-2 ${TAB_COLORS[tab]} `
                  : 'text-black',
              ]"
            >
              {{ TextTab_STATUS[tab] }}
              <span
                class="px-4 py-0.5 rounded-md text-xs font-bold"
                :class="BADGE_COLORS[tab]"
              >
                {{ tabCounts[tab] }}
              </span>
            </button>
          </div>

        </div>

        <div class="pr-6">
          <div class="w-full mt-4 flex flex-col gap-3 ">
            <!-- Header -->
            <div
              class="grid grid-cols-[1fr_2fr_2fr_2fr_2fr] bg-[#E8DED0] rounded-lg "
            >
              <div
                class="p-3 border border-[#0000002B] border-x-0 border-l rounded-l-lg font-normal text-center"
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
                class="p-3 border border-[#0000002B] border-x-0 font-normal text-center border-r rounded-r-lg"
              >
                STATUS
              </div>
            
            </div>

            <div class="flex-1">
               
                <template v-if="loading">
                  <SkeletonRow
                    v-for="i in itemsPerPage"
                    :key="i"
                    :colCount="5"
                    :icon="false"
                    :grid-cols="'grid-cols-[1fr_2fr_2fr_2fr_2fr]'"
                  />
                </template>

                
                <template v-else>
                  <div
                    v-for="bill in paginatedBills"
                    :key="bill.id"
                    class="grid grid-cols-[1fr_2fr_2fr_2fr_2fr] gap-0 bg-white rounded-lg shadow-md border border-gray-200 text-center"
                  >
                    <div class="p-3 border-gray-200 text-[#519BDD] flex justify-center items-center">{{ bill.id }}</div>
                    <div class="p-3 border-gray-200 flex justify-center items-center">{{ bill.name }}</div>
                    <div class="p-3 border-gray-200 flex justify-center items-center">THB {{ bill.amount }}</div>
                    <div class="p-3 border-gray-200 text-[#00000047] flex justify-center items-center">
                      {{ formatDisplayDate(bill.duedate) }}
                    </div>
                    <div class="p-3 capitalize flex justify-center items-center">
                      <h1 class="w-fit py-1 px-6 rounded-md" :class="[BG_STATUS[bill.status]]">
                        {{ Text_STATUS[bill.status] }}
                      </h1>
                    </div>
                  </div>
                </template>


                <div v-if="!loading && paginatedBills.length === 0" class="text-center py-8 text-gray-500">
                  ไม่มีรายการ
                </div>
              </div>
          </div>
          <div v-if="!loading && totalPages > 1" class="flex justify-end mt-2 mb-2">
            <Pagination
              :currentPage="currentPage"
              :maxPagesTotal="5"
              :totalPage="totalPages"
              @update:page="handlePageChange"
            />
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
  import ActionButton from "~/components/base/ActionButton.vue";
  import { Doughnut } from 'vue-chartjs'
  import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement, CategoryScale } from 'chart.js'
  import ConfirmModal from "~/components/Modal/ConfirmModal.vue";
  import Pagination from "~/components/common/Pagination.vue";
  import { formatDisplayDate } from "#imports";
  import { TAB_COLORS,BADGE_COLORS,BG_STATUS,TextTab_STATUS,Text_STATUS } from "~/constants/statusColor";
  import { useBillsStore } from "~/stores/bills";
  defineEmits(['add'])
  import dayjs from 'dayjs'
  import type { Bill, BillResponse,BillUI } from "~/types/bill";
  import { useAuth } from '~/stores/useAuth'

  type TabType = "All BILL" | "Paid" | "Pending" | "Late";
  const router = useRouter()
  ChartJS.register(Title, Tooltip, Legend, ArcElement, CategoryScale)
  const activeTab = ref("All BILL");
  const tabs: TabType[] = ["All BILL", "Paid", "Pending", "Late"];
  const showLogout =ref(false)
  const searchQuery = ref('')
  const searchInput = ref('')
  const billsStore =useBillsStore()
  const {user,logout} =useAuth()
  const username = computed(() => user.value?.username)
  let searchTimeout: ReturnType<typeof setTimeout> | null = null
  const isSelectedFromDropdown = ref(false)
  const searchResults = ref<BillUI[]>([])
  const loading = ref(true)  
  const userId = computed(() => user.value?.id);

  console.log(userId)
  const getDataBills =async(userId :number)=>{
    const res =await billsStore.getAllBills(userId)
    if(res  && Array.isArray(res)){
      const allowedStatuses = ["จ่ายแล้ว", "รอดำเนินการ", "จ่ายล่าช้า"];

      bills.value = res
        .filter(item => allowedStatuses.includes(item.status))
        .map(item =>({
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
                : "Pending",
      }))
    }else{
      bills.value =[]   
    }
  }

  watch(
    userId,
    async (id) => {
      if (id) {
        loading.value = true
        await getDataBills(id)
        loading.value = false
      } else {

        loading.value = true
      }
    },
    { immediate: true } 
  )

  const mounted = ref(false)
  onMounted(() => {
    mounted.value = true
  })

  const bills = ref<BillUI[]>([])


  const filteredBills = computed(() => {
    let result = bills.value

    if (activeTab.value !== "All BILL") {
      result = result.filter(b => b.status === activeTab.value)
    }

 
    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase().trim()
      result = result.filter(b => 
      b.name.toLowerCase().includes(q) ||
      b.amount.toString().toLowerCase().includes(q)


    )
    }

    return result
  })

  const statusCount = computed(() => {
    const counts = { Paid: 0, Pending: 0, Late: 0 }
    bills.value.forEach(b => {
      if (b.status === 'Paid') counts.Paid++
      else if (b.status === 'Pending') counts.Pending++
      else if (b.status === 'Late') counts.Late++
    })
    return counts
  })
  const totalAmount = computed(() => bills.value.reduce((sum, b) => sum + b.amount, 0))
  const paidAmount = computed(() => bills.value.filter(b => b.status === 'Paid').reduce((sum, b) => sum + b.amount, 0))

  const stats = computed(() => {
    const total = totalAmount.value
    const paid = paidAmount.value

    const totalPercent = total > 0
      ? Math.round((paid / total) * 100)
      : undefined  

    return {
      total: total.toLocaleString(),
      paid: paid.toLocaleString(),
      totalPercent,
    }
  })

  const Summary = computed(() => ({
    count: statusCount.value
  }))

  const chartData = computed(() => {
    const hasData = bills.value.length > 0

    return {
      labels: ['PAID', 'PENDING', 'LATED'],
      datasets: [
        {
          data: hasData
            ? [statusCount.value.Paid, statusCount.value.Pending, statusCount.value.Late]
            : [1, 1, 1], 
          backgroundColor: hasData
            ? ['#22C55E', '#E5C02FAD', '#DD5151']
            : ['#e5e7eb', '#e5e7eb', '#e5e7eb'], 
          borderColor: '#F4EFEF',
        }
      ]
    }
  })


  const chartOptions = computed (() => {
  const dataArray = chartData.value?.datasets?.[0]?.data ?? []
  const hasNoBills = bills.value.length === 0

  return {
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
          font: { size: 14 },
          filter: (item: any) => {
            const value = dataArray[item.index] ?? 0
            return value > 0 || hasNoBills
          }
        }
      },
      tooltip: {
        enabled: !loading.value && bills.value.length > 0
      }
    }
  }
})

  const tabCounts = computed<Record<TabType, number>>(() => {
    const useSearchResults = isSelectedFromDropdown.value
    const source = useSearchResults ? searchResults.value : bills.value

    const counts = { Paid: 0, Pending: 0, Late: 0 }
    source.forEach(b => {
      if (b.status === 'Paid') counts.Paid++
      else if (b.status === 'Pending') counts.Pending++
      else if (b.status === 'Late') counts.Late++
    })

    return {
      "All BILL": source.length,
      Paid: counts.Paid,
      Pending: counts.Pending,
      Late: counts.Late,
    }
  })

  const setActiveTab = (tab: string) => {
    activeTab.value = tab;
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
    logout()
    showLogout.value = false
    router.push('/login')
  }

  onMounted(() => {
    const today = dayjs().format('YYYY-MM-DD')
    bills.value.forEach(bill => {
      if (bill.status !== 'Paid' && dayjs(bill.duedate).isBefore(today)) {
        bill.status = 'Late'
      }
    })
  })

const handleBillSelect = (bill: any) => {
  searchInput.value = `${bill.name} - THB ${bill.amount} `
  searchQuery.value = bill.name
  activeTab.value = bill.status
  currentPage.value = 1

  isSelectedFromDropdown.value = true
  searchResults.value = filteredBills.value
}
  const handleClearSearch = () => {
    searchQuery.value = ''     
    searchInput.value = ''     
    activeTab.value = 'All BILL'  
    isSelectedFromDropdown.value = false
    searchResults.value = []  
    currentPage.value = 1
  }
  
const currentPage = ref(1)
const itemsPerPage = 5

const paginatedBills = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredBills.value.slice(start, start + itemsPerPage)
})

const totalPages = computed(() => {
  const count = filteredBills.value.length
  return count === 0 ? 0 : Math.ceil(count / itemsPerPage)
})


const handlePageChange = (page: number) => {
  currentPage.value = page
}
watch([filteredBills], () => {
  currentPage.value = 1
})

watch(searchInput, (newVal) => {
  const trimmed = newVal.trim()

  if (searchTimeout) clearTimeout(searchTimeout)

  if (trimmed.includes(' - THB ')) {
    return 
  }

  if (!trimmed) {
    searchQuery.value = ''     
    searchInput.value = ''     
    activeTab.value = 'All BILL'  
    isSelectedFromDropdown.value = false
    searchResults.value = []  
    currentPage.value = 1
    return
  }

  searchTimeout = setTimeout(() => {
    searchQuery.value = trimmed
  }, 400)
})
  </script>
