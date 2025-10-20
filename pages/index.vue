<template>
    <div class="container mx-auto p-4 text-center justify-center">
        <h1>Welcome to Nuxt 3!</h1>
        <NuxtLink to="/about">About page</NuxtLink>
    </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
router.push('/customers')
</script>

<style scoped>

</style>