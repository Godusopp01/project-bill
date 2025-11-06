<template>
  <div class="min-h-screen flex items-center justify-center bg-[#d9cbb6]">
    <div class="bg-[#f7ebdc] p-10 rounded-lg shadow-md w-full max-w-md">
      <h1 class="text-3xl font-bold text-center text-black">Project Bill</h1>
      <p class="text-center mt-1 mb-6 tracking-wide">REGISTER</p>

      <form @submit.prevent="handleRegister" class="space-y-4">

      <BaseInputLogin
          id="username"
          label="USERNAME"
          type="text"
          v-model.trim="username"
          :error="errors.username"
          @input="clearError('username')"
        />
        <BaseInputLogin
          id="email"
          label="E-MAIL"
          type="text"
          v-model="email"
          :error="errors.email"
          @input="clearError('email')"
        />
        <BaseInputLogin
          id="password"
          label="PASSWORD"
          type="password"
          v-model="password"
          :error="errors.password"
          @input="clearError('password')"
        />
        <BaseInputLogin
          id="confirmpassword"
          label="CONFIRM PASSWORD"
          type="password"
          v-model="confirmpassword"
          :error="errors.confirmpassword"
          @input="clearError('confirmpassword')"
        />
        
        <div class="flex items-center justify-between text-sm">
          <CheckboxAcceptRules id="acceptRule" v-model="acceptRules" label="ACCEPT RULES" @change="clearError('acceptRules')" />
        </div>
        
        <div class="flex flex-col items-center justify-center ">
          <button
            id="register"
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
import { ref } from 'vue'
import { navigateTo } from '#app'
import CheckboxAcceptRules from '~/components/common/CheckboxAcceptRules.vue'
import { useAuth } from '~/stores/useAuth'
import BaseInputLogin from '~/components/common/BaseInputLogin.vue'

definePageMeta({ layout: 'auth' })

const { errors, isLoading, register } = useAuth()

const username = ref('')
const email = ref('')
const password = ref('')
const confirmpassword = ref('')
const acceptRules = ref(false)

const clearError = (field: 'username' | 'email' | 'password' | 'confirmpassword' | 'acceptRules') => {
  errors.value[field] = ''
}

const handleRegister = async () => {
  const success = await register({
    username: username.value,
    email: email.value,
    password: password.value,
    confirmpassword: confirmpassword.value,
    acceptRules: acceptRules.value
  })
  if (success) navigateTo('/login')
}
</script>
