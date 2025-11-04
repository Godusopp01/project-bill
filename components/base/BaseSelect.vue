
<template>
  <div class="flex flex-col mb-4">
    <label v-if="label" :for="id" class="mb-1 text-lg">{{ label }}</label>
    <select
      :id="id"
      v-model="internalValue"
      class="border border-gray-400 rounded-md p-2 text-[#64748B]"
    >
      <option disabled value="">{{ placeholder }}</option>
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

<script setup lang="ts">
interface Option {
  label: string
  value: string | number
}

const props = defineProps<{
  modelValue: string | number
  label?: string
  id?: string
  options: Option[]
  placeholder?: string
}>()
const emit = defineEmits(["update:modelValue"]);
const internalValue = ref(props.modelValue || "");
watch(internalValue, (val) => emit("update:modelValue", val));
</script>
