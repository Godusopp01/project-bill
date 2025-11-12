<template>
  <div class="min-h-screen flex items-center justify-center bg-[#d9cbb6]">
    <div class="bg-[#f7ebdc] p-10 rounded-lg shadow-md w-full max-w-md">
      <h1 class="text-3xl font-bold text-center text-black">Project Bill</h1>
      <p class="text-center mt-1 mb-6 tracking-wide">LOGIN PAGE</p>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <BaseInputLogin
          id="email"
          label="E-MAIL"
          type="text"
          v-model="email"
          :error="errors.email"
          @input="clearError('email')"
        />
        <BaseInputPass 
          id="password"
          label="PASSWORD"
          type="password"
          v-model="password"
          :error="errors.password"
          @input="clearError('password')"
        />

        <div class="flex items-center justify-between text-sm">
          <CheckboxStayLogged id="staylogin" v-model="form.stayLogin" label="Stay logged in" />
          <div>
            WANNA SIGN UP?
            <NuxtLink to="/register" id="gotoSignup" class="text-green-600 font-semibold">CLICK HERE</NuxtLink>
          </div>
        </div>

        <div class="flex flex-col items-center justify-center">
          <button
            id="login"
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
import { useAuth } from '~/stores/useAuth'
import BaseInputLogin from '~/components/common/BaseInputLogin.vue'
import BaseInputPass from '~/components/base/BaseInputPass.vue'

definePageMeta({
  layout: 'auth' 
})

const { errors, isLoading, login } = useAuth()

const email = ref('')
const password = ref('')

const form = reactive({
  stayLogin: false
})

const clearError = (field: 'email' | 'password') => {
  errors.value[field] = ''
}

const handleLogin = async () => {
  console.log('Login data:', { 
    email: email.value, 
    password: '***', 
    stayLogin: form.stayLogin  
  })
  const success = await login({
    email: email.value,
    password: password.value,
    stayLogin: form.stayLogin
  })
  if (success) navigateTo('/dashboard')
}
</script>