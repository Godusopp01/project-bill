<template>
  <div class="flex bg-[#F5EBE0] min-h-screen">
    <main class="flex-1 p-2 sm:p-8">
      <BackButton id="back" @click="goBack" />

      <CustomerForm
        @submit="handleCreateCustomer"
        @cancel="goBack"
        class="mt-6"
      />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import CustomerForm from '~/components/Form.Customer/CustomerForm.vue'
import BackButton from '~/components/basecustomer/BackButton.vue'
import { useCustomerStore } from '~/stores/customer'

const router = useRouter()
const customerStore = useCustomerStore()

const currentUser = ref<any>(null)
const isSubmitting = ref(false)

onMounted(async () => {
  try {
    await customerStore.fetchCurrentUser()
    currentUser.value = customerStore.currentUser
  } catch (err) {
    console.error('ไม่สามารถโหลดข้อมูลผู้ใช้ได้:', err)
  }
})

async function handleCreateCustomer(formData: any) {
  if (isSubmitting.value) return
  isSubmitting.value = true

  try {
    if (!formData.firstname || !formData.lastname || !formData.phone || !formData.email) {
      alert('กรุณากรอกข้อมูลให้ครบถ้วน')
      isSubmitting.value = false
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      alert('กรุณากรอกอีเมลให้ถูกต้อง')
      isSubmitting.value = false
      return
    }

    if (!currentUser.value?.id) {
      alert('ไม่พบข้อมูลผู้ใช้ กรุณาเข้าสู่ระบบใหม่')
      isSubmitting.value = false
      return
    }

    const payload: any = {
      ...formData,
      bank: formData.paymentMethod?.label || '',
      payment: '',
      account: formData.account || '',
      create_by: currentUser.value.id,
    }
    delete payload.id

    console.log('ข้อมูลที่ส่งไป AddCustomer:', payload)
    await customerStore.addCustomerToAPI(payload)

    router.push('/customers')
  } catch (error: any) {
    console.error('Failed to add customer (in add.vue):', error)
    alert('เกิดข้อผิดพลาดระหว่างบันทึกข้อมูล กรุณาลองใหม่อีกครั้ง')
  } finally {
    isSubmitting.value = false
  }
}

function goBack() {
  router.back()
}
</script>