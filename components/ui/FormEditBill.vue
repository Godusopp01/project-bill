<template>
  <div
    class="w-full max-w-2xl bg-[#F4EFEF] mx-auto p-6 rounded-lg shadow-2xl shadow-[#00000040]"
  >
    <h1 class="text-2xl font-bold mb-2">Edit Bill</h1>
    <hr class="border-[#0000003B]" />

    <div class="flex flex-col mb-4 p-2">
      <label for="Title" class="mb-1 text-lg"> Title </label>
      <input
        maxlength="30"
        v-model="Title"
        id="Title"
        type="text"
        class="border p-2 rounded border-[#00000059]"
        placeholder="Placeholder ItemName "
      />
      <p class="text-xs text-[#64748B] text-end mt-1">
        <span :class="{ 'text-red-500': isOverLimit }">
          {{ charCount }} / {{ maxChars }}
        </span>
      </p>
      <div class="flex justify-between text-sm mt-1"></div>

      <label class="mt-2 text-lg mb-1">Details</label>
      <hr class="border-[#0000003B]" />
      <div class="mt-4 flex w-full gap-6">
        <div class="w-1/3">
          <div class="flex flex-col">
            <label for="Amount" class="mb-1 mt-4 text-lg"> Amount </label>
            <input
              id="Amount"
              type="text"
              class="border p-2 rounded border-[#00000059]"
              placeholder=" Amount"
            />
          </div>

          <div class="flex flex-col">
            <label for="Date" class="mb-1 mt-4 text-lg"> Date </label>
            <DatePicker v-model="selectedDate" :enable-time="true" />
          </div>
        </div>
        <div class="flex-1">
          <div class="flex flex-col">
            <label for="customer" class="mb-1 mt-4 text-lg">Customer</label>
            <select
              id="customer"
              class="border border-gray-400 rounded-md p-2 text-[#64748B]"
            >
              <option value="" disabled selected>Select Customer</option>
              <option value="customer1">Customer 1</option>
              <option value="customer2">Customer 2</option>
              <option value="customer3">Customer 3</option>
            </select>
          </div>

          <div class="flex flex-col">
            <label for="payment" class="mb-1 mt-4 text-lg">PAYMENT</label>
          </div>
          <div class="w-80 rounded-lg overflow-hidden shadow-md cursor-pointer">
            <button
              class="flex items-center justify-between w-full h-11 bg-[#8581816B]"
              @click="toggleDropdown"
            >
              <div class="flex items-center gap-2 pl-3 flex-1">
                <img
                  :src="selectedOption?.iconUrl"
                  alt="Payment Icon"
                  class="w-7 h-7"
                />

                <span class="text-black text-lg font-normal tracking-wide">
                  {{ selectedOption?.label }}
                </span>
              </div>

              <div
                class="flex items-center justify-center h-full w-13 bg-[#494646] rounded-md"
              >
                <svg
                  class="w-6 h-6 text-white transition-transform duration-300"
                  :class="isOpen ? 'rotate-180' : ''"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="3"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </div>
            </button>

            <div
              v-if="isOpen"
              class="absolute z-10 w-80 bg-white border border-gray-300 rounded-b-lg overflow-hidden"
            >
              <div
                v-for="option in availableOptions"
                :key="option.id"
                class="flex items-center gap-4 p-3 hover:bg-gray-100 transition-colors"
                @click="selectOption(option)"
              >
                <img :src="option.iconUrl" alt="Option Icon" class="w-7 h-7" />
                <span class="text-gray-800 font-normal">
                  {{ option.label }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="flex flex-col mt-2">
        <label for="description" class="mb-1 text-lg">Description</label>
        <textarea
          id="description"
          class="border p-2 rounded border-[#00000059]"
          rows="4"
          placeholder="Enter Details"
        ></textarea>
      </div>
    </div>
    <div class="flex justify-between px-4 pt-2">
      <div>
        <ActionButton
          label="Delete"
          variant="delete"
          @click="$emit('delete')"
        />
      </div>
      <div class="flex gap-4">
        <ActionButton
          label="Cancel"
          variant="cancel"
          @click="$emit('cancel')"
        />
        <ActionButton label="Edit" variant="edit" @click="$emit('edit')">
          <template #icon>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M4 12.6111L8.92308 17.5L20 6.5" />
            </svg>
          </template>
        </ActionButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import ActionButton from "../base/ActionButton.vue";
import DatePicker from "../common/DatePicker.vue";
interface PaymentOption {
  id: number;
  label: string;
  iconUrl: string;
}
defineEmits(["edit", "cancel", "delete"]);
const availableOptions: PaymentOption[] = [
  { id: 1, label: "QR Payment", iconUrl: "/imgPayment.png" },
  { id: 2, label: "Master Card", iconUrl: "/MasterCard.png" },
  { id: 3, label: "Master Card", iconUrl: "/MasterCard.png" },
];
const selectedDate = ref(null);
const iconUrl = ref("/imgPayment.png");

const isOpen = ref(false);
const Title = ref("");
const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
};
const selectedOption = ref<PaymentOption | null>(availableOptions[0] || null);
const selectOption = (option: PaymentOption) => {
  selectedOption.value = option;
  isOpen.value = false;
};
const charCount = computed(() => Title.value.length);

const maxChars = 30;
const isOverLimit = computed(() => charCount.value > maxChars);
</script>

<style scoped></style>
