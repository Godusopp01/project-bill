<template>
    <div class="bg-[rgb(245,233,217)]">
    
    <div class="flex-1">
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
import Buttonback from '~/components/base/Buttonback.vue'
import FormEditBill from '~/components/Form/Form-Edit-Bill.vue'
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