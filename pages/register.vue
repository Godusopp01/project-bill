<template>
  <div class="min-h-screen flex items-center justify-center bg-[#d9cbb6]">
    <div class="bg-[#f7ebdc] p-10 rounded-lg shadow-md w-full max-w-md">
      <h1 class="text-3xl font-bold text-center text-black">Project Bill</h1>
      <p class="text-center mt-1 mb-6 tracking-wide">REGISTER</p>

      <form @submit.prevent="handleRegister" class="space-y-4">

        <div>
          <label for="username" class="block text-sm font-semibold mb-1">USERNAME</label>
          <input
            v-model="username"
            id="username"
            type="username"
            class="w-full px-3 py-2 border border-gray-300 rounded bg-[#858181]/64 focus:outline-none"
            required
          />
          <p v-if="errors.username" class="text-red-500 text-sm mt-1">{{ errors.username }}</p>
        </div>

        <div>
          <label for="email" class="block text-sm font-semibold mb-1">E-MAIL</label>
          <input
            v-model="email"
            id="email"
            type="email"
            class="w-full px-3 py-2 border border-gray-300 rounded bg-[#858181]/64 focus:outline-none"
            required
          />
          <p v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</p>
        </div>

        <div>
          <label for="password" class="block text-sm font-semibold mb-1">PASSWORD</label>
          <input
            v-model="password"
            id="password"
            type="password"
            class="w-full px-3 py-2 border border-gray-300 rounded bg-[#858181]/64 focus:outline-none"
            required
          />
          <p v-if="errors.password" class="text-red-500 text-sm mt-1">{{ errors.password }}</p>
        </div>

        <div>
          <label for="confirmpassword" class="block text-sm font-semibold mb-1">CONFIRM PASSWORD</label>
          <input
            v-model="confirmpassword"
            id="confirmpassword"
            type="password"
            class="w-full px-3 py-2 border border-gray-300 rounded bg-[#858181]/64 focus:outline-none"
            required
          />
          <p v-if="errors.confirmpassword" class="text-red-500 text-sm mt-1">{{ errors.confirmpassword }}</p>
        </div>

        <div class="flex items-center justify-between text-sm">
          <CheckboxAcceptRules v-model="acceptRules" label="ACCEPT RULES" />
        </div>
        
        <div class="flex flex-col items-center justify-center ">
          <button
            type="submit"
            :disabled="isLoading"
            class="w-[90px] h-[40px] bg-[#4a90e2] text-black font-InriaSans rounded-md hover:bg-[#3b7bc4] transition disabled:opacity-50"
          >
            {{ isLoading ? 'Loading...' : 'REGISTER' }}
          </button>
        </div>
        
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { navigateTo } from '#app'
import axios from 'axios'
import CheckboxAcceptRules from '~/components/common/CheckboxAcceptRules.vue'

definePageMeta({ layout: 'auth' })

const username = ref('')
const email = ref('')
const password = ref('')
const confirmpassword = ref('')
const acceptRules = ref(false)
const stayLoggedIn = ref(false)
const isLoading = ref(false)
const errors = ref({
  username: '',
  email: '',
  password: '',
  confirmpassword: '',
  acceptRules: ''
})


let iziToast: any = null

onMounted(async () => {
  
  const module = await import('izitoast')
  iziToast = module.default || module 
  await import('izitoast/dist/css/iziToast.min.css')
})

const validateForm = () => {
  let valid = true
  errors.value.email = ''
  errors.value.password = ''
  if (!username.value) {
    errors.value.username = 'Please enter your username.'
    valid = false
  }

  if (!email.value) {
    errors.value.email = 'Please enter your email.'
    valid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    errors.value.email = 'Invalid email format.'
    valid = false
  }

  if (!password.value) {
  errors.value.password = 'Please enter your password'
  valid = false
} else {
  // ตรวจ password: ตัวใหญ่, ตัวเล็ก, ตัวเลข, ตัวอักษรพิเศษ, ความยาว >= 8
  const pwPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=[\]{};:'",.<>/?\\|`~]).{8,}$/
  if (!pwPattern.test(password.value)) {
    errors.value.password =
      'Password must be at least 8 characters and include uppercase, lowercase, number, and special character'
    valid = false
  }
}

if (!confirmpassword.value) {
  errors.value.confirmpassword = 'Please confirm your password.'
  valid = false
} else if (password.value && password.value !== confirmpassword.value) {
  errors.value.confirmpassword = 'Passwords do not match.'
  valid = false
} 

  if (!acceptRules.value) {
    errors.value.acceptRules = 'You must accept the rules to register.'
    valid = false
  }

  if (!valid && iziToast) {
    iziToast.warning({
      title: 'Form Incomplete',
      message: 'Please fill in all required fields correctly',
      position: 'topRight'
    })
  }

  return valid
}

const handleRegister = async () => {
  if (!validateForm()) return

  isLoading.value = true

  try {
    const res = await axios.post('https://apiv2.detectivedocs.xyz/auth/register', {
      username: username.value,
      email: email.value,
      password: password.value
    },
    {
    headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer YOUR_SECRET_TOKEN' 
        }
      }
    )

    if (res.status === 201 || res.data?.success) {
      iziToast?.success({
        title: 'Success',
        message: 'Account created successfully! You can log in now.',
        position: 'topRight'
      })
      navigateTo('/login')
    } else {
      iziToast?.error({
        title: 'Register Failed',
        message: res.data.message || 'Please try again.',
        position: 'topRight'
      })
    }
  } catch (err: any) {
    console.error('Register error:', err.response?.data || err.message)

    iziToast?.error({
      title: 'Server Error',
      message: err.response?.data?.message || 'Cannot connect to the server',
      position: 'topRight'
    })
  } finally {
    isLoading.value = false
  }
}
</script>
