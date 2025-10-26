<template>
  <div class="flex flex-col mt-2">
    <label v-if="label" :for="id" class="mb-1 text-lg">{{ label }}</label>
    <textarea
      :id="id"
      v-model="internalValue"
      :rows="rows"
      :placeholder="placeholder"
      class="border p-2 rounded border-[#00000059]"
    ></textarea>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  modelValue: String,
  label: String,
  id: String,
  placeholder: String,
  rows: { type: Number, default: 4 },
});

const emit = defineEmits(["update:modelValue"]);
const internalValue = ref(props.modelValue || "");
watch(internalValue, (val) => emit("update:modelValue", val));
</script>
