<template>
    <Buttonback @click="goToDashboard" />
    <div class="w-full max-w-2xl bg-[#F4EFEF] mx-auto p-6 rounded-lg shadow-md">
        <h1 class="text-2xl font-bold mb-2">Create Bills</h1>
        <hr class="border-[#0000003B]" />
        
        <div class="grid grid-cols-[0.5fr_1fr] gap-5 mt-5">
            <div>
                <label for="type" class="block text-m font-sarabun">Type</label>
                <BaseInput v-model="form.type_bill" id="type_bill" label="type" placeholder="input"/>
                <p v-if="errors.type_bill" class="text-red-500 text-sm mt-1">{{ errors.type_bill }}</p>
            </div>
            <div>
                <label for="id" class="block text-m font-sarabun">Name</label>
                <BaseInput v-model="form.name_bill" id="name_bill" label="id" placeholder="input here"/>
                <p v-if="errors.name_bill" class="text-red-500 text-sm mt-1">{{ errors.name_bill }}</p>
            </div>
        </div>

        <div class="grid grid-cols-[1fr_0.8fr] gap-5 mt-5">
            <div>
                <BaseSelect 
                    v-model="selectedCustomerId"
                    label="Customer"
                    :options="customers"
                    placeholder="-- Select Customer --"
                    :disabled="loadingCustomers"
                    class="text-black"
                />
                <p v-if="loadingCustomers" class="text-sm text-gray-500 mt-1">Loading customers...</p>
                <p v-if="errorCustomers" class="text-sm text-red-500 mt-1">{{ errorCustomers }}</p>
                <p v-if="errors.customer_name" class="text-red-500 text-sm mt-1">{{ errors.customer_name }}</p>
                <p v-else-if="form.customer_name" class="text-sm text-green-600 mt-1">
                    Will send: {{ form.customer_name }}
                </p>
            </div>

            <div class="mt-2">
                <label for="date" class="block text-m font-sarabun mb-1">Date</label>
                <DatePicker v-model="form.date" :enable-time="true" placeholder="Enter Date"/>
                <p v-if="errors.date" class="text-red-500 text-sm mt-1">{{ errors.date }}</p>
            </div>
        </div>

        <BaseItem v-model="form.products" />
        <p v-if="errors.products" class="text-red-500 text-sm mt-1">{{ errors.products }}</p>
       
        <div class="pt-3 mt-2">
            <BaseButton 
                @submit="handleSubmit"
                @draft="handleDraft"
                @cancel="handleCancel"
            />
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, reactive } from 'vue'
import BaseInput from '~/components/BaseAddbill/BaseInput.vue';
import DatePicker from '~/components/common/DatePicker.vue';
import BaseItem from '~/components/BaseAddbill/BaseItem.vue';
import BaseButton from '~/components/BaseAddbill/BaseButton.vue';
import BaseSelect from '../base/BaseSelect.vue';
import Buttonback from '../base/Buttonback.vue';
import { useRouter } from 'vue-router'
import { useAddBill } from '~/stores/addbill'
import { useCustomer } from '~/stores/useCustomer'

let iziToast: any = null

async function initToast() {
  if (!iziToast) {
    const module = await import('izitoast')
    iziToast = module.default || module
    await import('izitoast/dist/css/iziToast.min.css')
  }
}

const router = useRouter()
const goToDashboard = () => router.push('/dashboard')

const {
    form,
    submitForm,
    clearForm
} = useAddBill()

const {
    customers,
    loadingCustomers,
    errorCustomers,
    fetchCustomers,
    getCustomerById
} = useCustomer()

const selectedCustomerId = ref('')

const errors = reactive({
    type_bill: '',
    name_bill: '',
    customer_name: '',
    date: '',
    products: ''
})

const clearErrors = () => {
    errors.type_bill = ''
    errors.name_bill = ''
    errors.customer_name = ''
    errors.date = ''
    errors.products = ''
}

const validateForm = (): boolean => {
    clearErrors()
    let isValid = true
    
    if (!form.type_bill) {
        errors.type_bill = 'Enter type bill'
        isValid = false
    }
    
    if (!form.name_bill) {
        errors.name_bill = 'Enter name bill'
        isValid = false
    }
    
    if (!selectedCustomerId.value || !form.customer_name) {
        errors.customer_name = 'Select Customer'
        isValid = false
    }
    
    if (!form.date) {
        errors.date = 'Select Date'
        isValid = false
    }
    
    const invalidProduct = form.products.find(p => !p.name || p.price <= 0 || p.amount <= 0)
    if (invalidProduct) {
        errors.products = 'Enter product'
        isValid = false
    }
    
    return isValid
}

watch(selectedCustomerId, (newId) => {
    console.log('=== Customer Changed ===')
    console.log('Selected ID:', newId)
    
    errors.customer_name = ''
    
    if (newId) {
        const customer = getCustomerById(newId)
        console.log('Found customer object:', customer)
        
        if (customer) {
            form.customer_name = customer.firstname || customer.name || ''
            console.log('Set customer_name to:', form.customer_name)
        } else {
            console.warn('Customer not found for ID:', newId)
            errors.customer_name = 'ไม่พบข้อมูลลูกค้าที่เลือก'
        } 
    } else {
        form.customer_name = ''
    }
})

watch(() => form.type_bill, () => { if (errors.type_bill) errors.type_bill = '' })
watch(() => form.name_bill, () => { if (errors.name_bill) errors.name_bill = '' })
watch(() => form.date, () => { if (errors.date) errors.date = '' })
watch(() => form.products, () => { if (errors.products) errors.products = '' }, { deep: true })

onMounted(async () => {
    try {
        await fetchCustomers()
        console.log('Customers loaded:', customers.value.length)
    } catch (error) {
        console.error('Failed to load customers:', error)
    }
})

const resetForm = () => {
    clearForm()
    selectedCustomerId.value = ''
    clearErrors()
}
//status ผ่าน
const handleSubmit = async () => {
    await initToast()
    
    try {
        console.log('=== Before Submit (ผ่าน) ===')
        console.log('Form data:', {
            type_bill: form.type_bill,
            name_bill: form.name_bill,
            customer_name: form.customer_name,
            date: form.date,
            products: form.products
        })
        
        if (!validateForm()) {
            console.log('Validation failed')
            return
        }
     
        if (!form.customer_name && selectedCustomerId.value) {
            const customer = getCustomerById(selectedCustomerId.value)
            if (customer) {
                form.customer_name = customer.firstname || customer.name || ''
                console.log('Fixed customer_name to:', form.customer_name)
            } else {
                errors.customer_name = 'ไม่พบข้อมูลลูกค้าที่เลือก'
                return
            }
        }
        
        console.log('All validations passed - Status: ผ่าน')
        
        await submitForm('ผ่าน')
        
        resetForm()
        
    } catch (error: any) {
        console.error('=== Submit Error Details ===')
        console.error('Status:', error?.response?.status)
        console.error('Response Data:', error?.response?.data)
    }
}

//status ฉบับร่าง
const handleDraft = async () => {
    await initToast()
    
    try {
        console.log('=== Before Submit (ฉบับร่าง) ===')
        console.log('Form data:', {
            type_bill: form.type_bill,
            name_bill: form.name_bill,
            customer_name: form.customer_name,
            date: form.date,
            products: form.products
        })
        
        if (!validateForm()) {
            console.log('Validation failed')
            return
        }
     
        if (!form.customer_name && selectedCustomerId.value) {
            const customer = getCustomerById(selectedCustomerId.value)
            if (customer) {
                form.customer_name = customer.firstname || customer.name || ''
                console.log('Fixed customer_name to:', form.customer_name)
            } else {
                errors.customer_name = 'ไม่พบข้อมูลลูกค้าที่เลือก'
                return
            }
        }
        
        console.log('All validations passed - Status: ฉบับร่าง')
      
        await submitForm('ฉบับร่าง')
        
        resetForm()
        
    } catch (error: any) {
        console.error('=== Draft Error Details ===')
        console.error('Status:', error?.response?.status)
        console.error('Response Data:', error?.response?.data)
    }
}

const handleCancel = () => {
    resetForm()
    router.push('/dashboard')
}
</script>