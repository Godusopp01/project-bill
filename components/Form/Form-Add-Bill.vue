<template>
    <Buttonback @click="goToDashboard" />
    <div class="w-full max-w-2xl bg-[#F4EFEF] mx-auto p-6 rounded-lg shadow-md">
        <h1 class="text-2xl font-bold mb-2">Create Bills</h1>
        <hr class="border-[#0000003B]" />
        <div class="grid grid-cols-[0.5fr_1fr] gap-5 mt-5">
            <div>
                <label for="type" class="block text-m font-sarabun">Type</label>
                <BaseInput label="type" class="" placeholder="input" v-model="inputValue"/>
            </div>
            <div>
                <label for="id" class="block text-m font-sarabun">Name</label>
                <BaseInput label="id" class="" placeholder="input here" v-model="inputValue"/>
            </div>
            
        </div>

        <div class="grid grid-cols-[1fr_0.8fr] gap-5 mt-5">
            <div>
                <BaseSelect 
                v-model="form.customer"
                label="Customer"
                :options="customers"
                value="id"
                placeholder="-- Select Customer --"
            />
            </div>
            <div class="mt-2">
                <label for="date" class="block text-m font-sarabun mb-1">Date</label>
                <DatePicker v-model="form.date" :enable-time="true" placeholder="Enter Date"/>
            </div>
        </div>

        <div class="mt-6" v-for="(item, index) in items" :key="index">
            <BaseItem
              v-model:modelName="item.name"
              v-model:modelPrice="item.price"
              v-model:modelQty="item.qty"
            />
        </div>
        <div class="pt-3 mt-2">
            <BaseButton />
        </div>

    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseInput from '~/components/BaseAddbill/BaseInput.vue';
import DatePicker from '~/components/common/DatePicker.vue';
import BaseItem from '~/components/BaseAddbill/BaseItem.vue';
import BaseButton from '~/components/BaseAddbill/BaseButton.vue';
import BaseSelect from '../base/BaseSelect.vue';
import Buttonback from '../base/Buttonback.vue';
import { useRouter } from 'vue-router'

const router = useRouter()
function goToDashboard() {
  router.push('/dashboard')  
}

interface Item {
  name: string
  price: number
  qty: number
}

const items = ref<Item[]>([{ name: '', price: 0, qty: 0 }])
const inputValue = ref('')

const form =ref({
    date: '',
    customer: '',
})
const item = reactive({
    name: '',
    price: '',
    qty: ''
})
const customers = [
  { label: 'Customer 1', value: 'customer1' },
  { label: 'Customer 2', value: 'customer2' },
  { label: 'Customer 3', value: 'customer3' },
]
defineProps({
  'modelName': String,
  'modelPrice': Number,
  'modelQty': Number
})
const emits = defineEmits(['update:modelName','update:modelPrice','update:modelQty'])

</script>