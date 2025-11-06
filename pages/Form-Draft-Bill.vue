<template>
  <div class="w-full max-w-2xl bg-[#F4EFEF] mx-auto p-6 rounded-lg shadow-2xl shadow-[#00000040]">
    <h1 class="text-2xl font-bold mb-2">Edit Bill</h1>
    <hr class="border-[#0000003B] mb-2" />

    <BaseInput v-model="title" label="Title" placeholder="Placeholder ItemName" :maxLength="30" :showCounter="true"/>

    <label class="mt-4 text-lg">Details</label>
    <hr class="border-[#0000003B] mt-1" />

    <div class="mt-6 flex w-full gap-6 pr-6">
      <div class="w-1/3">
        <BaseInput v-model="amount" label="Amount" placeholder="Amount" :min="0"  type="number"/>
        <div class="flex flex-col">
          <label for="date" class="  text-lg">Date</label>
          <DatePicker v-model="selectedDate" :enable-time="true" placeholder="Enter Date"/>
        </div>
      </div>

      <div class="flex-1 flex flex-col justify-between">
        <div>
        <BaseSelect
          v-model="customer"
          label="Customer"
          :options="customers"
          placeholder="Select Customer"
        />
        </div>


        <div class="flex flex-col">
          <label for="payment" class="  text-lg">Payment</label>
          <PaymentDropdown v-model="selectedPayment" :options="paymentOptions" />
        </div>
      </div>
    </div>
    <div class="mt-6">
         <BaseTextarea v-model="description" label="Description" placeholder="Enter Details" />
    </div>

    <div class="flex justify-between mt-6">
      <ActionButton label="Delete" variant="delete" @click="$emit('delete')" />
      <div class="flex gap-4">
        <ActionButton label="Cancel" variant="cancel" @click="$emit('cancel')" />
        <ActionButton label="Edit" variant="edit" @click="$emit('edit')" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import BaseInput from '~/components/base/BaseInput.vue'
import BaseSelect from '~/components/base/BaseSelect.vue'
import BaseTextarea from '~/components/base/BaseTextarea.vue'
import DatePicker from '~/components/common/DatePicker.vue'
import ActionButton from '~/components/base/ActionButton.vue'
import PaymentDropdown from '~/components/ui/PaymentDropdown.vue'
interface Option {
  id: number
  label: string
  iconUrl: string
}

defineEmits(['edit', 'cancel', 'delete'])

const title = ref('')
const amount = ref('')
const description = ref('')
const customer = ref('')
const selectedDate = ref(null)
const selectedPayment = ref<Option | null>(null)

const customers = [
  { label: 'Customer 1', value: 'customer1' },
  { label: 'Customer 2', value: 'customer2' },
  { label: 'Customer 3', value: 'customer3' },
]

const paymentOptions: Option[] = [
  { id: 1, label: 'QR Payment', iconUrl: '/imgPayment.png' },
  { id: 2, label: 'Master Card', iconUrl: '/MasterCard.png' },
]

</script>
