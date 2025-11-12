<template>
  <Buttonback @click="goToBilllist" />
  <div class="w-full max-w-2xl bg-[#F4EFEF] mx-auto p-6 rounded-lg shadow-md">
    <h1 class="text-2xl font-bold mb-2">{{props.name}}</h1>
    <hr class="border-[#0000003B]" />

   
    <div v-if="loading" class="text-center py-10 text-gray-600">
      กำลังโหลดข้อมูลบิล...
    </div>

    
    <div v-else-if="bill">
      <div class="grid grid-cols-[0.5fr_1fr] gap-5 mt-5">
        <div>
          <label class="block text-m font-sarabun">Type</label>
          <BaseInput placeholder="เช่น ใบเสร็จรับเงิน" v-model="form.type_bill" />
        </div>
        <div>
          <label class="block text-m font-sarabun">Name</label>
          <BaseInput placeholder="เช่น บิลเดือนพฤศจิกายน" v-model="form.name_bill" />
        </div>
      </div>

      <div class="grid grid-cols-[1fr_0.8fr] gap-5 mt-5">
        <div>
          <BaseSelect
            v-model="form.customer_id"
            label="Customer"
            :options="customerOptions"
            placeholder="-- Select Customer --"
            @update:modelValue="onCustomerChange"
          />
        </div>
        <div>
          <label class="block text-m font-sarabun mb-1">Date</label>
          <DatePicker v-model="form.date" :enable-time="true" placeholder="Enter Date" />
        </div>
      </div>

  
      <div class="mt-6">
        <BaseItem v-model="form.products" @update:isValid="isProductValid = $event" />
      </div>

   
      <div class="pt-3 mt-6 flex gap-8 justify-between">
        <div class="flex gap-2 sm:gap-4">
          <ActionButton
            label="Reject"
            variant="reject"
            @click="$emit('reject')"
            :disabled="!isProductValid || form.products.length === 0"
          />
          <ActionButton
            label="Save Edit"
            variant="edit"
            @click="saveEdit"
            :disabled="!isProductValid || form.products.length === 0"
          />
        </div>
        <div class="flex gap-2 sm:gap-4">
          <ActionButton label="Cancel" variant="cancel" @click="$emit('cancel')" />
          <ActionButton label="Checking" variant="checking"  @click="checking" />
        </div>
      </div>
    </div>

   
    <div v-else class="text-center py-10 text-red-600">
      ไม่พบบิลที่ต้องการตรวจสอบ
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BaseInput from '~/components/BaseChecking/BaseInput.vue'
import DatePicker from '~/components/common/DatePicker.vue'
import BaseItem from '~/components/BaseChecking/BaseItem.vue'
import BaseSelect from '~/components/BaseChecking/BaseSelect.vue'
import Buttonback from '~/components/base/Buttonback.vue'
import ActionButton from '~/components/base/ActionButton.vue'
import type { Bill } from '~/types/bill'
import type { Customer } from '~/types/customer'

const router = useRouter()
const goToBilllist = () => router.push('/bill-list')


let iziToast: any = null
const initToast = async () => {
  if (!iziToast) {
    const module = await import('izitoast')
    iziToast = module.default || module
    await import('izitoast/dist/css/iziToast.min.css')
  }
}


onMounted(async () => {
  await initToast()
})

const props = defineProps<{
  bill: Bill | null
  customers: Customer[]
  loading?: boolean
  name:string
}>()

const emit = defineEmits<{
  (e: 'checking' , payload: any): void
  (e: 'reject'): void
  (e: 'cancel'): void
  (e: 'save', payload: any): void
  (e: 'change-customer', customerId: number): void
}>()

const isProductValid = ref(true)


const customerOptions = computed(() =>
  props.customers.map(c => ({
    label: `${c.firstname} ${c.lastname}`,
    value: c.id
  }))
)


const safeForm = computed(() => ({
  type_bill: props.bill?.type_bill ?? '',
  name_bill: props.bill?.name_bill ?? '',
  customer_id: props.bill?.customer_id ?? 0,
  date: props.bill?.date ?? '',
  products: props.bill?.products?.length
    ? props.bill.products.map(p => ({
        name: p.name ?? '',
        price: Number(p.price) || 0,
        amount: Number(p.amount) || 0
      }))
    : [] as { name: string; price: number; amount: number }[]
}))

const form = ref({
  type_bill: '',
  name_bill: '',
  customer_id: 0,
  date: '',
  products: [] as { name: string; price: number; amount: number }[]
})

watch(safeForm, (newVal) => {
  form.value = {
    type_bill: newVal.type_bill,
    name_bill: newVal.name_bill,
    customer_id: newVal.customer_id,
    date: newVal.date,
    products: [...newVal.products]
  }
}, { immediate: true, deep: true })


watch(() => form.value.customer_id, (newId) => {
  if (newId && newId !== props.bill?.customer_id) {
    emit('change-customer', newId)
  }
})


const saveEdit = async () => {
  if (!isProductValid.value) {
    iziToast.error({
      title: 'ข้อมูลไม่ครบ',
      message: 'กรุณากรอกชื่อสินค้า ราคา และจำนวนให้ครบทุกช่อง',
      position: 'topRight',
      timeout: 5000
    })
    return
  }

  if (form.value.products.length === 0) {
    iziToast.warning({
      title: 'ยังไม่มีสินค้า',
      message: 'กรุณาเพิ่มอย่างน้อย 1 รายการสินค้า',
      position: 'topRight'
    })
    return
  }

  const payload = {
    type_bill: form.value.type_bill,
    name_bill: form.value.name_bill,
    customer_id: form.value.customer_id,
    date: form.value.date,
    products: form.value.products,
    sum_amount: form.value.products.reduce((s, p) => s + p.amount, 0),
    sum_total: form.value.products.reduce((s, p) => s + (p.price * p.amount), 0)
  }

  emit('save', payload)
}
const checking = async () => {
  if (!isProductValid.value) {
    iziToast.error({
      title: 'ข้อมูลไม่ครบ',
      message: 'กรุณากรอกชื่อสินค้า ราคา และจำนวนให้ครบทุกช่อง',
      position: 'topRight',
      timeout: 5000
    })
    return
  }

  if (form.value.products.length === 0) {
    iziToast.warning({
      title: 'ยังไม่มีสินค้า',
      message: 'กรุณาเพิ่มอย่างน้อย 1 รายการสินค้า',
      position: 'topRight'
    })
    return
  }

  const payload = {
    type_bill: form.value.type_bill,
    name_bill: form.value.name_bill,
    customer_id: form.value.customer_id,
    date: form.value.date,
    products: form.value.products,
    sum_amount: form.value.products.reduce((s, p) => s + p.amount, 0),
    sum_total: form.value.products.reduce((s, p) => s + (p.price * p.amount), 0)
  }
  
  emit('checking', payload)
}

const onCustomerChange = (value: string | number) => {
  const newId = Number(value)
  if (!isNaN(newId) && newId > 0) {
    form.value.customer_id = newId
    emit('change-customer', newId)
  }
}
</script>

<style scoped>

</style>