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
import { navigateTo } from '#app'
import CheckboxStayLogged from '~/components/common/CheckboxStayLogged.vue'
import { useAuth } from '~/composables/useAuth'

definePageMeta({
  layout: 'auth' 
})

const { errors, isLoading, login } = useAuth()

const email = ref('')
const password = ref('')
const stayLoggedIn = ref(false)

const handleLogin = async () => {
  const success = await login({
    email: email.value,
    password: password.value,
    stayLoggedIn: stayLoggedIn.value
  })
  if (success) navigateTo('/dashboard')
}

</script>