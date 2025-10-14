<template>
    <div class="flex min-h-screen bg-[#F5E9D9]">
    <SideBox />
    <div class="flex-1 p-2 sm:ml-0 md:ml-64 mt-4">
        <Buttonback    @click="goToDashboard" />

        <FormEditBill 
        @edit="editbill"
        @cancel="cancelbill"
        @delete="deletebill"
        />
    </div>

  </div>
</template>

<script setup lang="ts">
import SideBox from '~/components/common/SideBox.vue'
import Buttonback from '~/components/ui/Buttonback.vue'
import FormEditBill from '~/components/ui/FormEditBill.vue'
const route =useRoute()
const router =useRouter()

const billId =route.params.id
const goToDashboard =()=>{
    router.push('/dashboard')
}
const editbill =()=>{
    console.log("edit")
}
const deletebill =()=>{
    console.log("delete")
}
const cancelbill =()=>{
    console.log("cancel")
}
</script>

<style scoped>

</style>