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

        <div class="flex items-center justify-between text-sm">
          <label class="flex items-center space-x-2">
            <input type="checkbox" v-model="stayLoggedIn" class="form-checkbox" />
            <span>Stay logged in</span>
          </label>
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

definePageMeta({
  layout: 'auth' 
})

const email = ref('')
const password = ref('')
const stayLoggedIn = ref(false)
const isLoading = ref(false)

const handleLogin = async () => {
  if (!email.value || !password.value) return alert('Please fill in both fields.')

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(email.value)) return alert('Invalid email format.')

  isLoading.value = true
  try {
    const res = await axios.post('http://localhost:3000/api/login', {
      email: email.value,
      password: password.value
    })

    if (res.data.success) {
      if (stayLoggedIn.value) localStorage.setItem('authToken', res.data.token)
      localStorage.setItem('authToken', res.data.token)
      navigateTo('/dashboard')
    } else {
      alert(res.data.message || 'Invalid email or password.')
    }
  } catch (err) {
    console.error(err)
    alert('Login failed. Please try again later.')
  } finally {
    isLoading.value = false
  }
}
</script>