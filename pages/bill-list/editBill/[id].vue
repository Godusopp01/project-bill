<template>
    <div class="bg-[rgb(245,233,217)]">
    
    <div class="flex-1">
        <Buttonback    @click="goToDashboard" />

        <FormEditBill 
        name="Checking Bill"
        :bill="Databill"
        @edit="updateBill"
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
import { useBillsStore  } from '~/stores/bills'
import type { Bill,BillUpdateRequest } from '~/types/bill'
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

const updateBill = async (payload: Partial<Bill>) => {
  if (!id) return

  const updatePayload: BillUpdateRequest = {
    type_bill: "ใบเสร็จ",
    name_bill: payload.title || "ไม่มีชื่อบิล",
    customer_name: payload.customer_id || "ไม่ระบุลูกค้า",
    date: payload.date || new Date().toISOString(),
    products: [{ name: "", price: 1, amount: 1 }], 
    sum_amount: Number(payload.amount) || 0,
    sum_total: Number(payload.amount) || 0,
    status: payload.status || "ฉบับร่าง",
  }

  const result = await billsStore.BillUpdate(id, updatePayload)

  if (result) {
    alert("บันทึกสำเร็จ")
    router.push("/dashboard")
  } else {
    alert("อัปเดตไม่สำเร็จ")
  }
}


</script>

<style scoped>

</style>