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
        type="email"
        placeholder="Example@gmail.com"
        :error="errors.email"
      >
        <template #leadingIcon>
          <EnvelopeIcon class="h-5 w-5 text-gray-400" />
        </template>
      </BaseInput>
      <BaseInput
        v-model="form.phone"
        id="phone"
        label="Phone"
        type="tel"
        placeholder="08********"
        :error="errors.phone"
      >
        <template #leadingIcon>
          <DevicePhoneMobileIcon class="h-5 w-5 text-gray-400" />
        </template>
      </BaseInput>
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

    <hr class="my-8" />

    <h2 v-if="showPayment" class="text-lg font-semibold text-gray-800 mb-4">Payment</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6" v-if="showPayment">
       <PaymentSelect
        id="payment"
        label="Bank"
         placeholder="-- Select Bank --"
        v-model="form.paymentMethod"
        :options="paymentOptions"
        :error="errors.paymentMethod"
      />
      <BaseInput
        v-model="form.account"
        id="account"
        label="Account"
        placeholder="Number account"
        :error="errors.account"
      />
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
   <BaseInput
      v-model="form.bank"
      id="bank"
      label="Bank"
      placeholder="Bank name"
      :error="errors.bank"
    />
     <BaseInput
        v-model="form.account"
        id="account"
        label="Account"
        placeholder="Number account"
        :error="errors.account"
      />
</div>

<div class="flex justify-end gap-4 mt-8 pt-6 border-t">
      <BaseButton 
        type="button" 
        variant="secondary" 
        @click="$emit('cancel')"
      >
        Cancel
      </BaseButton>
      <BaseButton 
        type="submit" 
        variant="primary"
      >
        <CheckIcon class="h-5 w-5" />
        {{ submitButtonText }}
      </BaseButton>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, reactive} from 'vue';
import { EnvelopeIcon, DevicePhoneMobileIcon, CheckIcon } from '@heroicons/vue/24/outline';
import BaseInput from '../basecustomer/Input.vue'; 
import BaseTextarea from '../basecustomer/Textarea.vue'; 
import BaseButton from '../basecustomer/Button.vue';
import PaymentSelect from '../basecustomer/PaymentSelect.vue';

interface PaymentOption {
  id: number | string;
  label: string;
  iconUrl: string;
}

const paymentOptions: PaymentOption[] = [
  { id: 1, label: "QR Payment", iconUrl: "/imgPayment.png" },
  { id: 2, label: "Master Card", iconUrl: "/MasterCard.png" },
];


const props = defineProps({
  title: {
    type: String,
    default: 'Create Customer'
  },
  initialData: {
    type: Object,
    default: () => ({})
  },
  submitButtonText: {
    type: String,
    default: 'Create' 
  },
    showPayment: {
    type: Boolean,
    default: true 
  }
});


const form = ref({
  firstname: '',
  lastname: '',
  email: '',
  phone: '',
  address: '',
  paymentMethod: null as PaymentOption | null,
  bank: '',
  account: '',
});

const errors = reactive<{ [key: string]: string }>({
  firstname: '',
  lastname: '',
  email: '',
  phone: '',
  address: '',
  paymentMethod: '',
  bank: '',
  account: '',
});

onMounted(() => {
  Object.assign(form.value, props.initialData);
  if (props.initialData && props.initialData.paymentMethod) {
    const payment = paymentOptions.find(p => p.label === props.initialData.paymentMethod.label || p.id === props.initialData.paymentMethod.id);
    if (payment) form.value.paymentMethod = payment;
  }
});

const emit = defineEmits(['submit', 'cancel']);

function validateForm() {
  Object.keys(errors).forEach(key => errors[key] = '');
  let isValid = true;
  const requiredMessage = "Don't correct"; 

  if (!form.value.firstname.trim()) {
    errors.firstname = requiredMessage;
    isValid = false;
  }
  if (!form.value.lastname.trim()) {
    errors.lastname = requiredMessage;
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
  if (!form.value.paymentMethod) {
  errors.paymentMethod = requiredMessage
  isValid = false
}
  if (!form.value.account.trim()) {
    errors.account = requiredMessage;
    isValid = false;
  }
  return isValid;
}

function handleSubmit() {
  if (!validateForm()) return;

  const payload = {
    ...form.value,
    payment: form.value.paymentMethod?.label || '',
  }

  emit('submit', payload)
}
</script>