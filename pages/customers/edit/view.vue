<template>
     <main class="flex-1 p-2 sm:p-8">
    <div>
        <BackButton @click="goBack"/>

        <Payment/>
    </div>
    </main>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import BackButton from '~/components/basecustomer/BackButton.vue';
import Payment from '~/components/Form.Customer/Payment.vue';

const router = useRouter()

function goBack() {
    router.back();
}

   
</script>

