<template>
  <div class="min-h-screen flex items-center justify-center bg-[#d9cbb6]">
    <div class="bg-[#f7ebdc] p-10 rounded-lg shadow-md w-full max-w-md">
      <h1 class="text-3xl font-bold text-center text-black">Project Bill</h1>
      <p class="text-center mt-1 mb-6 tracking-wide">LOGIN PAGE</p>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label for="email" class="block text-sm font-semibold mb-1">E-MAIL</label>
          <input
            v-model="email"
            id="email"
            type="email"
            class="w-full px-3 py-2 border border-gray-300 rounded bg-[#858181]/64 focus:outline-none"
            required
          />
        </div>
        <p v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</p>

        <div>
          <label for="password" class="block text-sm font-semibold mb-1">PASSWORD</label>
          <input
            v-model="password"
            id="password"
            type="password"
            class="w-full px-3 py-2 border border-gray-300 rounded bg-[#858181]/64 focus:outline-none"
            required
          />
        </div>
        <p v-if="errors.password" class="text-red-500 text-sm mt-1">{{ errors.password }}</p>

        <div class="flex items-center justify-between text-sm">
          <CheckboxStayLogged v-model="stayLoggedIn" label="Stay logged in" />
        <div>
            WANNA SIGN UP?
            <NuxtLink to="/register" class="text-green-600 font-semibold">CLICK HERE</NuxtLink>
          </div>
        </div>

        <div class="flex flex-col items-center justify-center">
          <button
            type="submit"
            :disabled="isLoading"
            class="w-[100px] h-[40px] bg-[#4a90e2] text-black font-InriaSans rounded-md hover:bg-[#3b7bc4] transition disabled:opacity-50"
          >
            {{ isLoading ? 'Loading...' : 'LOG IN' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'
import { navigateTo } from '#app'
import CheckboxStayLogged from '~/components/common/CheckboxStayLogged.vue'

let iziToast: any = null

onMounted(async () => {
  const module = await import('izitoast')
  iziToast = module.default
  await import('izitoast/dist/css/iziToast.min.css')
})

definePageMeta({
  layout: 'auth' 
})

const email = ref('')
const password = ref('')
const stayLoggedIn = ref(false)
const isLoading = ref(false)

const errors = ref({
  email: '',
  password: ''
})

const validateForm = () => {
  let valid = true
  errors.value.email = ''
  errors.value.password = ''

  if (!email.value) {
    errors.value.email = 'Please enter your email.'
    valid = false
  } else {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(email.value)) {
      errors.value.email = 'Invalid email format'
      valid = false
    }
  }

  if (!password.value) {
    errors.value.password = 'Please enter your password'
    valid = false
  } else if (password.value.length < 6) {
    errors.value.password = 'Password at least 6 characters'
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

const handleLogin = async () => {
  if (!validateForm()) return
  isLoading.value = true

  try {
    const res = await axios.post('http://localhost:3000/api/login', {
      email: email.value,
      password: password.value
    })

    if (res.data.success) {
      if (stayLoggedIn.value) localStorage.setItem('authToken', res.data.token)
      else sessionStorage.setItem('authToken', res.data.token)

      iziToast.success({
        title: 'Login Successful',
        message: 'Welcome',
        position: 'topRight'
      })

      navigateTo('/dashboard')
    } else {
      iziToast.error({
        title: 'Error',
        message: res.data.message || 'Invalid email or password',
        position: 'topRight'
      })
    }
  } catch (err) {
    console.error(err)
    iziToast.error({
      title: 'Server Error',
      message: 'Cannot connect to the server',
      position: 'topRight'
    })
  } finally {
    isLoading.value = false
  }
}
</script>