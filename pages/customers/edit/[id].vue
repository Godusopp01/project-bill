<template>
  <div class="flex bg-[#F5EBE0] min-h-screen">
    <main class="flex-1 p-4 sm:p-8 overflow-y-auto">
      <BackButton id="button.back" @click="goBack" />

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
 
        <div class="lg:col-span-2" v-if="customerToEdit">
          <CustomerForm
            :initialData="customerToEdit"
            submit-button-text="Save"
            @submit="handleSave"
            @cancel="goBack"
          >
            <template #title>
              <div class="flex items-baseline gap-2">
                <h1 class="text-3xl font-bold text-gray-800">Detail Customer</h1>
                <span class="text-3xl font-bold text-red-600">(Can edit)</span>
              </div>
            </template>
          </CustomerForm>
        </div>


        <div class="lg:col-span-1 h-full">
          <div class="bg-white p-6 rounded-xl shadow-lg h-full">
            <h2 class="text-lg font-bold text-gray-800 mb-4">Related Bill</h2>

            <div v-if="customerToEdit?.id">
              <BillItem
                :customerId="customerToEdit.id"
                @view-detail="viewDetail"
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import CustomerForm from '~/components/Form.Customer/CustomerForm.vue'
import BackButton from '~/components/basecustomer/BackButton.vue'
import BillItem from '~/components/Form.Customer/BillItem.vue'
import { useCustomerStore } from '~/stores/customer'

const router = useRouter()
const route = useRoute()
const customerStore = useCustomerStore()

const customerToEdit = ref<Record<string, any> | null>(null)

type CustomerUser = {
  id: number
  category: string
  dueDate: string
  price: string
  status: string
}

const viewDetail = (item: CustomerUser) => {
  console.log('View detail (from BillItem component):', item)
}

function goBack() {
  router.back()
}


async function loadCustomerData() {

  if (!customerStore.currentUser) {
    await customerStore.fetchCurrentUser()
  }
  
  if (!customerStore.currentUser) {
     alert('ไม่สามารถยืนยันตัวตนได้ กรุณาเข้าสู่ระบบใหม่')
     router.push('/login')
     return
  }

  const id = Number(route.params.id)
  if (!id) {
    alert('ไม่พบ ID ของลูกค้า')
    goBack()
    return
  }

  try {
    customerToEdit.value = await customerStore.fetchCustomerById(id)
    if (!customerToEdit.value) {
      alert('ไม่พบข้อมูลลูกค้า หรือคุณไม่มีสิทธิ์เข้าถึง')
      goBack()
    }
  } catch (err) {
    console.error('Error loading customer detail:', err)
    alert('เกิดข้อผิดพลาดในการโหลดข้อมูล')
    goBack()
  }
}

async function handleSave(formData: any) {
  if (!customerToEdit.value) return

  try {
    const currentCustomerId = Number(route.params.id)
    if (!currentCustomerId) {
      console.error('Cannot update: Customer ID is missing from route.')
      return
    }

    const dataToSave: any = {
      id: currentCustomerId,
      firstname: formData.firstname,
      lastname: formData.lastname,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      bank: formData.paymentMethod?.label || '',
      payment: '',
    }

    console.log('Final complete data being sent:', dataToSave)

    await customerStore.updateCustomerToAPI(dataToSave)
    router.push('/customers')
  } catch (err: any) {
    console.error('Update failed (in handleSave):', err)

    const apiMessage = err.response?.data?.message
    if (apiMessage) {
      if (Array.isArray(apiMessage)) {
        alert('เกิดข้อผิดพลาดในการบันทึกข้อมูล: ' + apiMessage.join(', '))
      } else if (typeof apiMessage === 'string') {
        alert('เกิดข้อผิดพลาดในการบันทึกข้อมูล: ' + apiMessage)
      } else {
        alert('เกิดข้อผิดพลาดในการบันทึกข้อมูล กรุณาลองใหม่อีกครั้ง')
      }
    } else {
      alert('เกิดข้อผิดพลาดในการบันทึกข้อมูล กรุณาลองใหม่อีกครั้ง')
    }
  }
}


onMounted(async () => {
  await loadCustomerData()
})
</script>