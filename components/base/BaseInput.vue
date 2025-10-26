<template>
  <div class="flex flex-col w-full">
  
    <label v-if="label" :for="id" class="mb-1 text-lg font-medium">
      {{ label }}
    </label>

  
    <input
      :id="id"
      :type="type"
      v-model="internalValue"
      :placeholder="placeholder"
      class="border p-2 rounded border-[#00000059]  "
      :class="[error ? 'border-[#F68080D1]  focus:ring-red-300 focus:outline-none' :'']"
      :maxlength="maxLength"
      :min="min"
      @input="validateInput"
    />

    <div class="flex justify-between">
        <p
            class="text-xs  min-h-[1.25rem] transition-all duration-200"
            :class="error ? 'text-[#F68080D1] opacity-100' : 'opacity-0'"
            >
            {{ error || ' ' }}
        </p>
        <p v-if="showCounter" class="text-xs  text-[#64748B] text-end mt-1">
            {{ internalValue.length }}/{{ maxLength }}
        </p>    
    </div>

  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  modelValue: { type: String, default: "" },
  label: { type: String, default: "" },
  id: { type: String, default: "" },
  type: { type: String, default: "text" },
  placeholder: { type: String, default: "" },
  maxLength: { type: Number},
  min: { type: Number },
  showCounter: { type: Boolean, default: false },
  error: { type: String, default: "" },
});

const emit = defineEmits(["update:modelValue"]);

const internalValue = ref(props.modelValue);
const error = ref('')

watch(internalValue, (val) => emit("update:modelValue", val));
watch(
  () => props.modelValue,
  (val) => (internalValue.value = val)
);


const validateInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  let value = target.value

  if (props.type === 'number') {
    const num = Number(value)
    if (isNaN(num)) {
      error.value = 'Please enter a valid number'
      return
    }

    if (props.min !== undefined && num < props.min) {
      value = String(props.min)
      error.value = `Minimum value is ${props.min}`
    } else if (props.maxLength !== undefined && num > props.maxLength) {
      value = String(props.maxLength)
      error.value = `Maximum value is ${props.maxLength}`
    } else {
      error.value = ''
    }
  }

  internalValue.value = value
  emit('update:modelValue', value)
}

</script>
