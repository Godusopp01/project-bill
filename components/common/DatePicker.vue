<template>
  <div class="relative w-full">
    <VueDatePicker
      v-model="innerValue"
      :format="format"
      :placeholder="placeholder"
      :enable-time-picker="enableTime"
      :class="customClass"
      :teleport="false"
      :inputClass="'custom-datepicker-input border border-gray-300 rounded-lg px-3 py-2 w-full text-gray-100 focus:ring-2 focus:ring-orange-400'"
    />
  </div>
</template>

<script setup lang="ts">
import VueDatePicker from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'


const props = defineProps<{
  modelValue: Date | Date[] | string | null
  placeholder?: string
  format?: string
  enableTime?: boolean
  customClass?: string
}>()

const emit = defineEmits(['update:modelValue'])

const innerValue = ref(props.modelValue)

watch(innerValue, (val) => {
  emit('update:modelValue', val)
})

watch(
  () => props.modelValue,
  (val) => {
    innerValue.value = val
  }
)
</script>

<style scoped>
/*  ช่อง input */
::v-deep(.custom-datepicker-input) {
  background-color: #F4EFEF !important;
  color: #333;                         
  caret-color: #333;                   
}

/* ปรับ popup calendar ให้เข้าธีม */
::v-deep(.dp__theme_light) {
  --dp-background-color: #F4EFEF;      
  --dp-text-color: #333;                
  --dp-hover-color: #e2ded9;           
  --dp-border-color: #0000006B;              
  --dp-primary-color: #0066FF;         
  --dp-selected-color: #0066FF;         
  --dp-disabled-color: #aaa;            
  --dp-border-radius: 5px;              
}


::v-deep(.dp__day, .dp__month, .dp__year) {
  font-weight: 500;
}
</style>