<template>
  <form @submit.prevent="handleSubmit" class="bg-white p-6 sm:p-8 rounded-xl shadow-lg w-full max-w-4xl mx-auto">
    <div class="flex items-center mb-6">
      <slot name="title">
        <h1 class="text-3xl font-bold text-gray-800">{{ title }}</h1>
      </slot>
    </div>

    <hr class="mb-6" />

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      <BaseInput
        v-model="form.firstname"
        id="firstName"
        label="First name"
        placeholder="Input firstname here"
        :error="errors.firstname"
      />
      <BaseInput
        v-model="form.lastname"
        id="lastName"
        label="Last name"
        placeholder="Input lastname here"
        :error="errors.lastname"
      />
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      <BaseInput
        v-model="form.email"
        id="email"
        label="Email"
        type="text"
        placeholder="Example@gmail.com"
        :error="errors.email"
      />
      <BaseInput
        v-model="form.phone"
        id="phone"
        label="Phone"
        type="tel"
        placeholder="08********"
        @input="handlePhoneInput"
        :error="errors.phone"
      />
    </div>

    <div class="mb-6">
      <BaseTextarea
        v-model="form.address"
        id="address"
        label="Address"
        placeholder="Input address here"
        :error="errors.address"
      />
    </div>

    <div class="flex justify-end gap-4 mt-8 pt-6 border-t">
      <BaseButton id="cancel-button" type="button" variant="secondary" @click="$emit('cancel')">
        Cancel
      </BaseButton>
      <BaseButton id="submit-button" type="submit" variant="primary">
        {{ submitButtonText }}
      </BaseButton>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, reactive, watch, onMounted } from 'vue'
import BaseInput from '../basecustomer/Input.vue'
import BaseTextarea from '../basecustomer/Textarea.vue'
import BaseButton from '../basecustomer/Button.vue'
import { useCustomerStore } from '~/stores/customer'

const props = defineProps({
  title: { type: String, default: 'Create Customer' },
  initialData: { type: Object, default: () => ({}) },
  submitButtonText: { type: String, default: 'Create' },
})

const emit = defineEmits(['submit', 'cancel'])
const customerStore = useCustomerStore()

const form = ref({
  id: null as number | null,
  firstname: '',
  lastname: '',
  email: '',
  phone: '',
  address: '',
  payment: '',
  bank: '',
  account: '',
})

const errors = reactive<{ [key: string]: string }>({
  firstname: '',
  lastname: '',
  email: '',
  phone: '',
  address: '',
  payment: '',
  bank: '',
  account: '',
})

watch(
  () => props.initialData,
  (newData) => {
    if (newData && Object.keys(newData).length > 0) {
      Object.assign(form.value, newData)
    }
  },
  { immediate: true }
)

function handlePhoneInput(event: Event) {
  const input = event.target as HTMLInputElement
  input.value = input.value.replace(/\D/g, '').slice(0, 10)
  form.value.phone = input.value
}

async function loadAllCustomers() {
  if (!customerStore.allCustomers || customerStore.allCustomers.length === 0) {
    await customerStore.fetchCustomersFromAPI()
  }
}

async function validateForm() {
  await loadAllCustomers()

  Object.keys(errors).forEach((key) => (errors[key] = ''))
  let isValid = true
  const requiredMessage = 'Don\'t correct'

  const nameRegex = /^[a-zA-Z\u0E00-\u0E7F\s]+$/
  const firstname = form.value.firstname.trim()
  const lastname = form.value.lastname.trim()
  const email = form.value.email.trim()
  const phone = form.value.phone.trim()

  if (!firstname) {
    errors.firstname = requiredMessage
    isValid = false
  } else if (!nameRegex.test(firstname)) {
    errors.firstname = 'กรุณากรอกชื่อด้วยตัวอักษรเท่านั้น'
    isValid = false
  }


  if (!lastname) {
    errors.lastname = requiredMessage
    isValid = false
  } else if (!nameRegex.test(lastname)) {
    errors.lastname = 'กรุณากรอกนามสกุลด้วยตัวอักษรเท่านั้น'
    isValid = false
  }

  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/
  if (!email) {
    errors.email = requiredMessage
    isValid = false
  } else if (!emailRegex.test(email)) {
    errors.email = 'กรุณากรอกอีเมลให้ถูกต้อง'
    isValid = false
  }


  const duplicateByEmail = customerStore.allCustomers.find(
    (c) => c.email.toLowerCase().trim() === email.toLowerCase() && c.id !== form.value.id
  )
  if (duplicateByEmail) {
    errors.email = 'อีเมลนี้ถูกใช้งานแล้ว'
    isValid = false
  }


  const duplicateByName = customerStore.allCustomers.find(
    (c) => c.firstname.toLowerCase().trim() === firstname.toLowerCase() && c.id !== form.value.id
  )
  if (duplicateByName) {
    errors.firstname = 'ชื่อนี้ซ้ำกับลูกค้าที่มีอยู่แล้ว'
    isValid = false
  }

  const phoneRegex = /^[0-9]{10}$/
  if (!phoneRegex.test(phone)) {
    errors.phone = 'กรุณากรอกเบอร์โทรศัพท์ให้ครบ 10 หลัก'
    isValid = false
  }


  if (!form.value.address.trim()) {
    errors.address = requiredMessage
    isValid = false
  }

  return isValid
}


async function handleSubmit() {
  if (!(await validateForm())) return

  try {
    await emit('submit', form.value)
  } catch (error: any) {
    console.error('API error:', error)
    if (error.response?.data?.message?.[0]) {
      errors.email = error.response.data.message[0] 
    } else {
      alert('เกิดข้อผิดพลาดในการบันทึกข้อมูล กรุณาลองใหม่อีกครั้ง')
    }
  }
}

onMounted(async () => {
  await loadAllCustomers()
})
</script>