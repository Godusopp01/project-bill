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

        <div>
          <label for="email" class="block text-sm font-semibold mb-1">CONFIRM PASSWORD</label>
          <input
            v-model="confirmpassword"
            id="confirmpassword"
            type="password"
            class="w-full px-3 py-2 border border-gray-300 rounded bg-[#858181]/64 focus:outline-none"
            required
          />
        </div>

        <div class="flex items-center justify-between text-sm">
          <label class="flex items-center space-x-2">
            <input type="checkbox" v-model="stayLoggedIn" class="form-checkbox" />
            <span>ACCEPT RULES</span>
          </label>
        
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

<script setup>
import { ref } from 'vue'
import { navigateTo } from '#app'
import axios from 'axios'

definePageMeta({
  layout: 'auth'
})

const username = ref('')
const email = ref('')
const password = ref('')
const confirmpassword = ref('')
const stayLoggedIn = ref(false)
const isLoading = ref(false)

const handleRegister = async () => {
 
  if (!username.value || !email.value || !password.value || !confirmpassword.value) {
    alert("Please fill in all fields.")
    return
  }

  if (password.value !== confirmpassword.value) {
    alert("Passwords do not match!")
    return
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(email.value)) {
    alert("Please enter a valid email.")
    return
  }

  isLoading.value = true

  try {
    //API
    const res = await axios.post('http://localhost:3000/api/register', {
      username: username.value,
      email: email.value,
      password: password.value,
      stayLoggedIn: stayLoggedIn.value
    })

    if (res.data.success) {
      alert('Registration successful!')
      navigateTo('/login')  
    } else {
      alert(res.data.message)
    }
  } catch (err) {
    console.error(err)
    alert('Registration failed')
  } finally {
    isLoading.value = false
  }
}
</script>