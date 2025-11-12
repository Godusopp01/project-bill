<template>
  <form class="bg-[#F4EFEF] p-6 sm:p-8 rounded-xl shadow-lg w-full max-w-4xl mx-auto">
    <div class="flex items-center mb-6">
      <slot>
        <h1 class="text-3xl font-bold text-gray-800">Payment</h1>
      </slot>
    </div>

    <hr class="mb-6"/>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

      <div>
        <BaseSelect
          v-model="customer"
          label="Customer"
          :options="customers"
          placeholder="-- Select Customer --"
        />
      </div>

      <div>
        <label class="mb-1 text-lg">Payment</label>
        <PaymentSelect
          v-model="paymentMethod"
          :options="paymentOptions"
        />
      </div>

      <div class="col-span-2">
  <div class="mb-2">
    <slot>
      <h1 class="text-2xl font-semibold">Details</h1>
    </slot>
</div>
  <hr class="w-full border-gray-500"/>
</div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
                <label for="type" class="block text-m font-sarabun">Type</label>
                <BaseInput label="type" v-model="inputValue"/>

                 <div class="mt-2">
                <label for="date" class="block text-m font-sarabun mb-1">Date</label>
                <DatePicker v-model="form.date" :enable-time="true" placeholder="Enter Date"/>
            </div>
            </div>
        </div>

  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseSelect from '../base/BaseSelect.vue'
import PaymentSelect from '../basecustomer/PaymentSelect.vue'
import BaseInput from '~/components/BaseAddbill/BaseInput.vue';
import DatePicker from '~/components/common/DatePicker.vue';


interface PaymentOption {
  id: number
  label: string
  value: string
  iconUrl: string
}

const form = ref({
    date: ''
})
const customer = ref('')     
const inputValue = ref('')                  
const paymentMethod = ref<PaymentOption | null>(null) 
const customers = [
  { label: 'Customer 1', value: 'customer1' },
  { label: 'Customer 2', value: 'customer2' },
  { label: 'Customer 3', value: 'customer3' },
]

const paymentOptions: PaymentOption[] = [
  { id: 1, label: 'Credit Card', value: 'credit_card', iconUrl: '/icons/credit-card.svg' },
  { id: 2, label: 'Bank Transfer', value: 'bank_transfer', iconUrl: '/icons/bank.svg' },
  { id: 3, label: 'Cash', value: 'cash', iconUrl: '/icons/cash.svg' },
]

</script>
