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
import { ref } from 'vue'
import { navigateTo } from '#app'
import CheckboxAcceptRules from '~/components/common/CheckboxAcceptRules.vue'
import { useAuth } from '~/composables/useAuth'

definePageMeta({ layout: 'auth' })

const { errors, isLoading, register } = useAuth()

const username = ref('')
const email = ref('')
const password = ref('')
const confirmpassword = ref('')
const acceptRules = ref(false)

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
