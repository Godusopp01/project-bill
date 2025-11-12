<template>
  <div class="min-h-screen bg-[rgb(245,233,217)] p-6">
    <FormDraftBill
      name="draft"
      :bill="billsStore.currentBill"
      :customers="billsStore.customerList"
      :loading="billsStore.isLoading"
      @checking="handleChecking"
      @reject="handleDelete"
      @save="handleSave"
      @cancel="Cancel"
      @change-customer="handleChangeCustomer"
    />
  </div>
</template>

<script setup lang="ts">
import { useBillsStore } from '~/stores/bills'
import { useRoute, useRouter } from 'vue-router'
import { onMounted } from 'vue'
import FormDraftBill from '~/components/Form/Form-draft-bill.vue'
import { useAuthStore } from '~/stores/auth'

const billsStore = useBillsStore()
const route = useRoute()
const router = useRouter()
const billId = Number(route.params.id)
let iziToast: any = null
const authStore = useAuthStore()

const initToast = async () => {
  if (!iziToast) {
    const module = await import('izitoast')
    iziToast = module.default || module
    await import('izitoast/dist/css/iziToast.min.css')
  }
}

onMounted(async () => {
  await initToast() 

  if (!billId) {
    iziToast.warning({
      title: 'ไม่พบบิล',
      message: 'กรุณาเลือกบิลที่ถูกต้อง',
      position: 'topRight'
    })
    return router.push('/bill-list')
  }

  const userStr = localStorage.getItem('user') || sessionStorage.getItem('user')
  const user = userStr ? JSON.parse(userStr) : null
  const userId = user?.id 

  billsStore.resetCheckingData()
  const success = await billsStore.fetchBillById(billId)
  
  if (!success) {
    iziToast.error({
      title: 'ไม่พบบิล',
      message: 'กรุณาตรวจสอบรหัสบิลอีกครั้ง',
      position: 'topRight',
      timeout: 5000
    })
    router.push('/bill-list')
    return
  }

  await billsStore.fetchCustomersByUser(userId)
})


const handlePassed = async () => {
  const success = await billsStore.setStatusPassed(billId)
  if (success) {
    iziToast.success({
      title: 'สำเร็จ!',
      message: 'เปลี่ยนสถานะเป็น "ผ่านแล้ว" แล้ว',
      position: 'topRight'
    })
    router.push('/bill-list')
  } else {
    iziToast.error({
      title: 'ผิดพลาด',
      message: 'ไม่สามารถเปลี่ยนสถานะได้',
      position: 'topRight'
    })
    router.push('/bill-list')
  }
}


const handleDelete= async () => {
  
  const success = await billsStore.Bill_Delete(billId)
  if (success) {
    iziToast.success({
      title: 'ลบสำเร็จ!',
      message: 'บิลถูกลบแล้ว',
      position: 'topRight',
      timeout: 4000
    })
    router.push('/bill-list')
  } else {
    iziToast.error({
      title: 'ลบบิลไม่สำเร็จ',
      message: 'กรุณาลองใหม่อีกครั้ง',
      position: 'topRight'
    })
  }
}


const handleSave = async (payload: any) => {
  const customer = billsStore.customerList.find(c => 
    c.id === (billsStore.currentCustomerId || payload.customer_id)
  )

  const customerName = customer
    ? `${customer.firstname}`
    : "ไม่ระบุ"

  const cleanPayload = {
    type_bill: payload.type_bill?.trim() || "ใบเสร็จ",
    name_bill: payload.name_bill?.trim() || "บิล",
    customer_name: customerName,
    date: payload.date,
    products: payload.products.map((p: any) => ({
      name: p.name?.trim() || "สินค้า",
      price: Number(p.price), 
      amount: Number(p.amount)
    })),
    sum_amount: Number(payload.sum_amount),
    sum_total: Number(payload.sum_total), 
    status: "ฉบับร่าง"
  }

  const result = await billsStore.updateBill(billId, cleanPayload)
  
  if (result) {
    iziToast.success({ 
      title: 'บันทึกสำเร็จ!', 
      message: 'แก้ไขบิลเรียบร้อยแล้ว', 
      position: 'topRight',
      timeout: 4000
    })
    router.push('/bill-list')
  } else {
    iziToast.error({
      title: 'บันทึกไม่สำเร็จ',
      message: 'กรุณาลองใหม่อีกครั้ง',
      position: 'topRight'
    })
  }
}

const Cancel = () => {
  iziToast.info({
    title: 'ยกเลิก',
    message: 'กลับไปหน้ารายการบิล',
    position: 'topRight',
    timeout: 2000
  })
  router.push('/bill-list')
}


const handleChangeCustomer = (newCustomerId: number) => {
  billsStore.setCurrentCustomerId(newCustomerId)
}
const handleChecking = async (payload: any) => {
  const customer = billsStore.customerList.find(c => 
    c.id === (billsStore.currentCustomerId || payload.customer_id)
  )

  const customerName = customer ? `${customer.firstname}` : "ไม่ระบุ"

  const cleanPayload = {
    type_bill: payload.type_bill?.trim() || "ใบเสร็จ",
    name_bill: payload.name_bill?.trim() || "บิล",
    customer_name: customerName,
    date: payload.date,
    products: payload.products.map((p: any, index: number) => ({
      id: p.id || undefined,
      name: p.name?.trim() || "สินค้า",
      price: Number(p.price),
      amount: Number(p.amount)
    })),
    sum_amount: Number(payload.sum_amount),
    sum_total: Number(payload.sum_total),
    status: "ผ่าน" 
  }

  const result = await billsStore.updateBill(billId, cleanPayload) 
  
  if (result) {
    iziToast.success({ 
      title: 'สำเร็จ!', 
      message: 'บันทึกและเปลี่ยนเป็น "รอดำเนินการ"', 
      position: 'topRight'
    })
    router.push('/bill-list')
  } else {
    iziToast.error({
      title: 'ผิดพลาด',
      message: 'ไม่สามารถบันทึกได้'
    })
  }
}
</script>