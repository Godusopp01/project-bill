<template>
  <div class="px-4 sm:px-6 lg:px-8">
    <div class="pr-0 sm:pr-6">
      <!-- Bills list -->
      <div class="w-full mt-4 flex flex-col gap-1 bg-white rounded-lg shadow-[0_4px_4px_#00000040] overflow-x-auto">
        <!-- Header -->
        <div
          class="grid grid-cols-[1fr_2.5fr_2fr_2fr_1fr_0.5fr] sm:grid-cols-[1fr_2.5fr_2fr_2fr_1fr_0.5fr] bg-[#F4EFEF] rounded-lg mb-2 min-w-[600px]"
        >
          <div
            class="p-2 sm:p-3 border border-[#0000002B] border-x-0 border-l-1 rounded-l-lg font-normal text-center text-sm sm:text-base"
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
            class="p-2 sm:p-3 border border-[#0000002B] border-x-0 font-normal text-center text-sm sm:text-base"
          >
            STATUS
          </div>
          <div
            class="p-2 sm:p-3 border border-[#0000002B] border-x-0 border-r-1 rounded-r-lg"
          ></div>
        </div>

        <!-- Rows -->
        <div class="p-1 mb-2">
          <div
            v-for="bill in bills"
            :key="bill.id"
            class="grid grid-cols-[1fr_2.5fr_2fr_2fr_1fr_0.5fr] sm:grid-cols-[1fr_2.5fr_2fr_2fr_1fr_0.5fr] gap-0 bg-white rounded-lg shadow-md border border-gray-200 text-center min-w-[600px]"
          >
            <div
              class="p-2 sm:p-3 border-gray-200 text-[#519BDD] text-center flex justify-center items-center text-sm sm:text-base"
            >
              {{ bill.id }}
            </div>
            <div class="p-2 sm:p-3 border-gray-200 flex justify-center items-center text-sm sm:text-base">
              {{ bill.name }}
            </div>
            <div class="p-2 sm:p-3 border-gray-200 flex justify-center items-center text-sm sm:text-base">
              THB {{ bill.amount }}
            </div>
            <div
              class="p-2 sm:p-3 border-gray-200 text-[#00000047] flex justify-center items-center text-sm sm:text-base"
            >
              {{ bill.duedate }}
            </div>
            <div class="p-2 sm:p-3 capitalize flex justify-center items-center">
              <h1
                class="w-fit py-1 px-4 sm:px-6 rounded-md text-sm sm:text-base"
                :class="[BG_STATUS[bill.status]]"
              >
                {{ bill.status }}
              </h1>
            </div>
            <div class="p-1 flex justify-center items-center">
              <button
                @click="$router.push(`/dashboard/editbill/${bill.id}`)"
                class="bg-[#519BDD91] p-1 rounded-sm"
              >
                <svg
                  width="16"
                  height="16"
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

    <div class="flex flex-col md:flex-row w-full justify-between gap-4 pr-0 sm:pr-6">
      <div class="w-full">
        <!-- Draft -->
        <div class="w-full mt-4 flex flex-col bg-white rounded-lg min-h-[20rem] h-full overflow-x-auto">
          <!-- Header -->
          <div
            class="grid grid-cols-[1fr_2fr_2fr] bg-[#F4EFEF] rounded-lg min-w-[400px]"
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

          <!-- Rows -->
          <div
            v-for="bill in Example"
            :key="bill.id"
            class="grid grid-cols-[1fr_2fr_2fr] gap-0 bg-white shadow-md border-b border-gray-200 text-center min-w-[400px]"
          >
            <div
              class="p-2 sm:p-3 border-gray-200 text-[#519BDD] text-center flex justify-center items-center text-sm sm:text-base"
            >
              {{ bill.id }}
            </div>
            <div class="p-2 sm:p-3 border-gray-200 flex justify-center items-center text-sm sm:text-base">
              {{ bill.name }}
            </div>
            <div class="p-2 sm:p-3 capitalize flex justify-center items-center gap-1">
              <h1
                class="w-fit py-1 px-4 sm:px-6 rounded-md text-sm sm:text-base"
                :class="[BG_STATUS[bill.status]]"
              >
                {{ bill.status }}
              </h1>
              <div class="p-1 flex justify-center items-center">
                <button
                  @click="$router.push(`/dashboard/editbill/${bill.id}`)"
                  class="bg-[#519BDD91] p-1 rounded-sm"
                >
                  <svg
                    width="16"
                    height="16"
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
      <div class="w-full">
        <!-- Delete List -->
        <div class="mt-4 rounded-lg bg-white p-1 min-h-[20rem] h-full overflow-x-auto">
          <div
            v-for="bill in DeleteList"
            :key="bill.id"
            class="grid grid-cols-[1fr_2fr_2fr_2fr_1fr] gap-0 bg-white shadow-md border-gray-200 text-center min-w-[500px]"
          >
            <div
              class="p-2 sm:p-3 border-gray-200 text-[#FF0105] text-center flex justify-center items-center text-sm sm:text-base"
            >
              {{ bill.id }}
            </div>
            <div class="p-2 sm:p-3 border-gray-200 flex justify-center items-center text-sm sm:text-base">
              {{ bill.name }}
            </div>
            <div class="p-2 sm:p-3 border-gray-200 flex justify-center items-center text-sm sm:text-base">
              THB{{ bill.amount }}
            </div>
            <div class="p-2 sm:p-3 capitalize flex justify-center items-center gap-1">
              <h1
                class="w-fit py-1 px-4 sm:px-6 rounded-md text-sm sm:text-base"
                :class="[BG_STATUS[bill.status]]"
              >
                {{ bill.status }}
              </h1>
            </div>
            <div class="p-1 flex justify-center items-center">
              <button
                @click="$router.push(`/dashboard/editbill/${bill.id}`)"
                class="bg-[#FF0105] p-1 rounded-sm"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 1024 1024"
                  xmlns="http://www.w3.org/2000/svg"
                  class="cursor-pointer hover:scale-110 transition-transform"
                >
                  <path
                    fill="#fff"
                    d="M352 192V95.936a32 32 0 0 1 32-32h256a32 32 0 0 1 32 32V192h256a32 32 0 1 1 0 64H96a32 32 0 0 1 0-64h256zm64 0h192v-64H416v64zM192 960a32 32 0 0 1-32-32V256h704v672a32 32 0 0 1-32 32H192zm224-192a32 32 0 0 0 32-32V416a32 32 0 0 0-64 0v320a32 32 0 0 0 32 32zm192 0a32 32 0 0 0 32-32V416a32 32 0 0 0-64 0v320a32 32 0 0 0 32 32z"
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
import { BG_STATUS } from "~/constants/statusColor";
const bills = [
  { id: 1, name: "Internet", amount: 200, duedate: "Oct 08", status: "Paid" },
  { id: 2, name: "Internet", amount: 200, duedate: "Oct 08", status: "Pend" },
  { id: 3, name: "Internet", amount: 300, duedate: "Oct 08", status: "Late" },
  { id: 4, name: "Internet", amount: 200, duedate: "Oct 08", status: "Paid" },
  { id: 5, name: "Internet", amount: 200, duedate: "Oct 08", status: "Paid" },
];
const Example = [
  { id: "010", name: "Example", status: "Draft" },
  { id: "011", name: "Example", status: "Draft" },
  { id: "012", name: "Example", status: "Draft" },
  { id: "013", name: "Example", status: "Draft" },
];
const DeleteList = [
  { id: "010", name: "Example", amount: 100, status: "REJECT" },
  { id: "011", name: "Example", amount: 100, status: "REJECT" },
  { id: "012", name: "Example", amount: 100, status: "REJECT" },
  { id: "013", name: "Example", amount: 100, status: "REJECT" },
];
</script>

<style scoped>

</style>