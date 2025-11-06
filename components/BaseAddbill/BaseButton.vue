<template>
    <div class="flex justify-between items-center mt-5">
            <button @click="createDraft" type="button" class="bg-[#adadad] hover:bg-gray-500 text-grey px-6 py-2 rounded-md">Draft</button>
            <div class="flex gap-4">
                <button @click="cancelForm" type="button" class="bg-[#e7eaee] hover:bg-blue-300 px-4 py-2 text-[#64748b] rounded">Cancel</button>
                <button 
                @click="createBill"
                type="button" 
                class="flex items-center justify-center bg-[#519bdd] hover:bg-blue-500 text-white px-12 py-2 rounded"
                ><CheckIcon class="h-5 w-5 text-white" />
                create</button>
            </div>
        </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { CheckIcon } from '@heroicons/vue/24/outline'
const router = useRouter()

const createBill = () => {
  
};
function createDraft() {
  router.push('/Form-Draft-Bill')  
}
function cancelForm() {
  router.push('/dashboard')
}
</script>