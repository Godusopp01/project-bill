<template>
  <div class="w-full max-w-2xl bg-[#F4EFEF] mx-auto p-6 rounded-lg shadow-2xl shadow-[#00000040]">
    <h1 class="text-2xl font-bold mb-2">{{props.name}}</h1>
    <hr class="border-[#0000003B] mb-2" />
    <div class="flex justify-center items-center">
    <BaseInput v-model="title" id="Type" label="Type" placeholder="Daily" :maxLength="256" :showCounter="false"/>
    <div class="flex flex-col">
      <label for="date" class="  text-lg">Date</label>
      <DatePicker v-model="selectedDate" id="date" :enable-time="true" placeholder="Enter Date"/>
    </div>
    </div>

    <label class="mt-4 text-lg">Details</label>
    <hr class="border-[#0000003B] mt-1" />

    <div class="mt-6 flex w-full gap-6 pr-6">
      <div class="w-1/3">
        <BaseInput v-model="amount" id="Amount" label="Amount" placeholder="Amount" :min="0"  type="number" />

      </div>

      <div class="flex-1 flex flex-col justify-between">
        <div>
        <BaseSelect
          v-model="customer"
          label="Customer"
          :options="customers"
          placeholder="Select Customer"
          id="customer"
        />
        </div>


        <div class="flex flex-col">
          <label for="payment" class="  text-lg">Payment</label>
          <PaymentDropdown id="payment" v-model="selectedPayment" :options="paymentOptions" />
        </div>
      </div>
    </div>
    <div class="mt-6">
         <BaseTextarea v-model="description" id="description" label="Description" placeholder="Enter Details" />
    </div>

    <div class="flex justify-between mt-6">
      <ActionButton id="delete" label="Delete" variant="delete" @click="$emit('delete')" />
      <div class="flex gap-4">
        <ActionButton id="cancel" label="Cancel" variant="cancel" @click="$emit('cancel')" />
        <ActionButton id="edit" label="Edit" variant="edit" @click="onEdit" />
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
import PaymentDropdown from '../ui/PaymentDropdown.vue'
import type { Bill } from '~/types/bill'
interface Option {
  id: number
  label: string
  iconUrl: string
}

const emit = defineEmits<{
  (e: 'edit', payload: Partial<Bill>): void
  (e: 'cancel'): void
  (e: 'delete'): void
}>()


const title = ref('')
const amount = ref('')
const description = ref('')
const customer = ref('')
const selectedDate = ref<Date | null>(null)
const selectedPayment = ref<Option | null>(null)
const props = defineProps<{ 
  bill: Bill | null 
  name:string

}>()
const customers = [
  { label: 'Customer 1', value: 'customer1' },
  { label: 'Customer 2', value: 'customer2' },
  { label: 'Customer 3', value: 'customer3' },
]

const paymentOptions: Option[] = [
  { id: 1, label: 'QR Payment', iconUrl: '/imgPayment.png' },
  { id: 2, label: 'Master Card', iconUrl: '/MasterCard.png' },
]
watch(
  () => props.bill,
  (newBill) => {
    if (!newBill) return
    title.value = newBill.title || ''
    amount.value = newBill.amount?.toString() || ''
    description.value = newBill.description || ''
    //customer.value = newBill.customer_id || ''
    selectedDate.value = newBill.date ? new Date(newBill.date) : null
    selectedPayment.value = newBill.payment_method
      ? paymentOptions.find(p => p.label === newBill.payment_method) || null
      : null
  },
  { immediate: true }
)

const onEdit = () => {
  emit('edit', {
    title: title.value,
    amount: amount.value,
    description: description.value,
    //customer_id: customer.value,
    date: selectedDate.value?.toISOString() || null,
    payment_method: selectedPayment.value?.label || '',
  })
}

</script>
