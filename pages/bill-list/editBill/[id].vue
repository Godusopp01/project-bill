<template>
    <div class="bg-[rgb(245,233,217)]">
    
    <div class="flex-1">
        <Buttonback    @click="goToDashboard" />

        <FormEditBill 
        name="Checking Bill"
        :bill="Databill"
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
import { useBillsStore  } from '#imports'
import type { Bill } from '~/types/bill'
const billsStore =useBillsStore()
const route =useRoute()
const router =useRouter()
const id = Number(route.params.id);
const Databill =ref<Bill |null >(null)

const getDataBills =async()=>{
    const id = Number(route.params.id);
    if (!id) return;
    const res =await billsStore.fetchBillById(id)
    
    if(res){
        Databill.value= res
        console.log(Databill.value)
    }else{
      console.warn("ไม่พบข้อมูล หรือเกิดข้อผิดพลาด");
    }
}
onMounted(async ()=>{
    await getDataBills()
})
const billId =route.params.id
const goToDashboard =()=>{
    router.back()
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