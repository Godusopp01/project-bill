<template>
  <form @submit.prevent="handleSubmit" class="bg-white p-6 sm:p-8 rounded-xl shadow-lg w-full max-w-4xl mx-auto">
    <div class="flex items-center mb-6">
      <h1 class="text-2xl font-bold text-gray-800">{{ title }}</h1>
    </div>
    <hr class="mb-6" />

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      <div>
        <label for="firstName" class="block text-sm font-medium text-gray-700 mb-1">First name</label>
        <div class="relative">
          <input 
            v-model="form.firstName" 
            type="text" 
            id="firstName" 
            placeholder="Input firstname here" 
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            :class="{ 'border-red-500 text-red-600 placeholder-red-400 focus:ring-red-500 focus:border-red-500': errors.firstName }"
          />
          <span v-if="errors.firstName" class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <XMarkIcon class="h-6 w-6 text-red-500 stroke-2" />
          </span>
        </div>
        <p v-if="errors.firstName" class="mt-1 text-xs text-red-600">{{ errors.firstName }}</p>
      </div>
      <div>
        <label for="lastName" class="block text-sm font-medium text-gray-700 mb-1">Last name</label>
        <div class="relative">
          <input 
            v-model="form.lastName" 
            type="text" 
            id="lastName" 
            placeholder="Input lastname here" 
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500" 
            :class="{ 'border-red-500 text-red-600 placeholder-red-400 focus:ring-red-500 focus:border-red-500': errors.lastName }"
          />
          <span v-if="errors.lastName" class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <XMarkIcon class="h-6 w-6 text-red-500 stroke-2" />
          </span>
        </div>
        <p v-if="errors.lastName" class="mt-1 text-xs text-red-600">{{ errors.lastName }}</p>
      </div>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      <div>
        <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <div class="relative">
          <span class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <EnvelopeIcon class="h-5 w-5 text-gray-400" />
          </span>
          <input 
            v-model="form.email" 
            type="email" 
            id="email" 
            placeholder="Example@gmail.com" 
            class="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500" 
            :class="{ 'border-red-500 text-red-600 placeholder-red-400 focus:ring-red-500 focus:border-red-500': errors.email }"
          />
          <span v-if="errors.email" class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <XMarkIcon class="h-6 w-6 text-red-500 stroke-2" />
          </span>
        </div>
        <p v-if="errors.email" class="mt-1 text-xs text-red-600">{{ errors.email }}</p>
      </div>
      <div>
        <label for="phone" class="block text-sm font-medium text-gray-700 mb-1">Phone</label>
        <div class="relative">
          <span class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <DevicePhoneMobileIcon class="h-5 w-5 text-gray-400" />
          </span>
          <input 
            v-model="form.phone" 
            type="tel" 
            id="phone" 
            placeholder="08********" 
            class="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            :class="{ 'border-red-500 text-red-600 placeholder-red-400 focus:ring-red-500 focus:border-red-500': errors.phone }" 
          />
           <span v-if="errors.phone" class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <XMarkIcon class="h-6 w-6 text-red-500 stroke-2" />
          </span>
        </div>
        <p v-if="errors.phone" class="mt-1 text-xs text-red-600">{{ errors.phone }}</p>
      </div>
    </div>

    <div class="mb-6">
      <label for="address" class="block text-sm font-medium text-gray-700 mb-1">Address</label>
      <div class="relative">
        <textarea 
          v-model="form.address" 
          id="address" 
          rows="4" 
          placeholder="Input address here" 
          class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          :class="{ 'border-red-500 text-red-600 placeholder-red-400 focus:ring-red-500 focus:border-red-500': errors.address }"
        ></textarea>
        <span v-if="errors.address" class="absolute top-3 right-0 flex items-center pr-3 pointer-events-none">
          <XMarkIcon class="h-6 w-6 text-red-500 stroke-2" />
        </span>
      </div>
      <p v-if="errors.address" class="mt-1 text-xs text-red-600">{{ errors.address }}</p>
    </div>

    <hr class="my-8" />

    <h2 class="text-lg font-semibold text-gray-800 mb-4">Payment</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label for="bank" class="block text-sm font-medium text-gray-700 mb-1">Bank</label>
        <div class="relative">
          <select v-model="form.bank" id="bank" class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            :class="{ 'border-red-500 text-red-600 focus:ring-red-500 focus:border-red-500': errors.bank }">
            <option disabled value="">-- Select Bank --</option>
            <option>Kasikorn Bank</option>
          </select>
          <span v-if="errors.bank" class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <XMarkIcon class="h-6 w-6 text-red-500 stroke-2" />
          </span>
        </div>
        <p v-if="errors.bank" class="mt-1 text-xs text-red-600">{{ errors.bank }}</p>
      </div>
      <div>
        <label for="account" class="block text-sm font-medium text-gray-700 mb-1">Account</label>
        <div class="relative">
          <input 
            v-model="form.account" 
            type="text" 
            id="account" 
            placeholder="Number account" 
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            :class="{ 'border-red-500 text-red-600 placeholder-red-400 focus:ring-red-500 focus:border-red-500': errors.account }"
          />
          <span v-if="errors.account" class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <XMarkIcon class="h-6 w-6 text-red-500 stroke-2" />
          </span>
        </div>
        <p v-if="errors.account" class="mt-1 text-xs text-red-600">{{ errors.account }}</p>
      </div>
    </div>


    <div class="flex justify-end gap-4 mt-8 pt-6 border-t">
      <button type="button" @click="$emit('cancel')" class="px-6 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 font-semibold">
        Cancel
      </button>
      <button type="submit" class="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 font-semibold flex items-center gap-2">
        <CheckIcon class="h-5 w-5" />
        {{ submitButtonText }}
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue';
import { EnvelopeIcon, DevicePhoneMobileIcon, XMarkIcon, CheckIcon } from '@heroicons/vue/24/outline';


const props = defineProps({
  initialData: {
    type: Object,
    default: () => ({})
  },
  title: {
    type: String,
    default: 'Create Customer'
  },
  submitButtonText: {
    type: String,
    default: 'Create' 
  }
});


const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  bank: '',
  account: '',
});

const errors = reactive<{ [key: string]: string }>({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  bank: '',
  account: '',
});

const emit = defineEmits(['submit', 'cancel']);

function validateForm() {
  
  Object.keys(errors).forEach(key => errors[key] = '');
  let isValid = true;
  const requiredMessage = "Don't correct"; 

  if (!form.value.firstName.trim()) {
    errors.firstName = requiredMessage;
    isValid = false;
  }
  if (!form.value.lastName.trim()) {
    errors.lastName = requiredMessage;
    isValid = false;
  }
  if (!form.value.email.trim()) {
    errors.email = requiredMessage;
    isValid = false;
  }
  if (!form.value.phone.trim()) {
    errors.phone = requiredMessage;
    isValid = false;
  }
  if (!form.value.address.trim()) {
    errors.address = requiredMessage;
    isValid = false;
  }
  if (!form.value.bank) {
    errors.bank = requiredMessage;
    isValid = false;
  }
  if (!form.value.account.trim()) {
    errors.account = requiredMessage;
    isValid = false;
  }

  return isValid;
}


function handleSubmit() {
  
  if (validateForm()) {
    emit('submit', form.value);
  }
}


</script>