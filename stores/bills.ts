import { defineStore } from "pinia";
import axios from 'axios';  
import type { Bill, BillResponse ,BillUbdateRequest} from "~/types/bill";
import { unref } from "vue"
export const useBillsStore = defineStore("Bills",{
    state: () =>({
        url:{
            bill_id:'https://apiv2.detectivedocs.xyz/bills/findOne/:id',
            bills_findAll: "https://apiv2.detectivedocs.xyz/bills/findAll",
            createBill:'https://apiv2.detectivedocs.xyz/bills/create',
            bill_edit:'https://apiv2.detectivedocs.xyz/bills/update/:id',
            Bill_delete:'https://apiv2.detectivedocs.xyz/bills/delete/:id'
        },
    }),
    actions:{
        async fetchBillById(id:number){
            try{
                const res = await axios.get(this.url.bill_id.replace(":id",String(id)))
                if(res.status ==200){
                    const data:BillResponse =res.data
                    return data
                }else{
                    return false
                }
            }catch (erorr:any){
                if(erorr.response&&erorr.response.status == 401){
                    window.open("/login","_self")
                }else{
                    console.error("เกิดข้อผิดพลาดในการโหลดข้อมูล",erorr)
                }
                return null
            }
        },
        async getAllBills(params?:{
            page?: number;
            limit?: number;
            search?: string;
            sortBy?: string;
            orderBy?: string;
            findAll?: boolean;
            status?: string;
        }): Promise<BillResponse | null>{
            try{
                //const token =localStorage.getItem("authToken") ||  sessionStorage.getItem("authToken");
                const token ='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MiwidXNlcm5hbWUiOiJhcmFrIiwiZW1haWwiOiJhcmFrQGV4YW1wbGUuY29tIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3NjIyNDA2NTAsImV4cCI6MTc2MjMyNzA1MH0.AjG77qxclxJYID4hCeSRGWpv8PLE14_oRgI_MBHnbBo'

                if (!token) throw new Error("ไม่มีสิทธ์การเข้าถึง กำลังเปลี่ยนไปหน้า Login")

                    const rawQuery = {
                    page: params?.page ?? 1,
                    limit: params?.limit ?? 5,
                    search: params?.search,
                    sortBy: params?.sortBy,
                    orderBy: params?.orderBy,
                    findAll: params?.findAll,
                    status: params?.status,
                    }

                const query = Object.fromEntries(
                    Object.entries(rawQuery).filter(
                        ([, value]) => value !== undefined && value !== null && value !== ""
                    )
                )

                const url = unref(this.url.bills_findAll)


                const res =await axios.get<BillResponse>(url,{
                    headers:{
                        Authorization:`Bearer ${token}`
                    },
                    params:query
                })

                if(res.status === 200){
                        const data:BillResponse =res.data
                    return data
                }
            }catch(error:any){
                if(error.response?.status ==401){
                    console.error("ไม่มีสิทธ์การเข้าถึง กำลังเปลี่ยนไปหน้า Login")
                    window.open("/login","_self")
                }else{
                 console.error("เกิดข้อผิดพลาดในการโหลดข้อมูล", error);
                }
            }return null;
            
        },
        async createBill(data:{
            title: string;
            description: string;
            amount:  number;
            status: string;
        }){
            try{
                const token =localStorage.getItem("authToken") ||  sessionStorage.getItem("authToken");

                if (!token) throw new Error("ไม่มีสิทธ์การเข้าถึง กำลังเปลี่ยนไปหน้า Login")
                
                const res = await axios.post(`${this.url.createBill}`,data,{
                        headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                     },
                })
                if (res.status === 201 || res.status === 200) {
                 console.log(" Bill created:", res.data);
                return res.data;
                }
            }catch(error:any){
            if (error.response?.status === 401) {
                    navigateTo("/login");
            }
            console.error(" Error creating bill:", error);
            return null;
            }
        },
        async BillUpdate(data:BillUbdateRequest,id:number): Promise<Bill | null>
        
        {
            try{
                const token =localStorage.getItem("authToken") ||  sessionStorage.getItem("authToken");

                if (!token) throw new Error("ไม่มีสิทธ์การเข้าถึง กำลังเปลี่ยนไปหน้า Login")
                const res = await axios.patch<Bill>(`${this.url.bill_edit}`,data,{
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                })
                if(res.status === 200){
                    const data:Bill =res.data
                    return data
                }
 
            }catch(error:any){
                if (error.response?.status === 401) {
                        navigateTo("/login");
                }
                
                console.error(" Error creating bill:", error);
            return null;
            }
            return null;
        },
        async Bill_Delte(id:number){
            try{
                const token =localStorage.getItem("authToken") ||  sessionStorage.getItem("authToken");

                if (!token) throw new Error("ไม่มีสิทธ์การเข้าถึง กำลังเปลี่ยนไปหน้า Login")
                const res =await axios.delete(this.url.Bill_delete.replace(":id",String(id)),{
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },})
                if(res.status === 200){
                    return true

                }
            }catch(error:any){
            if (error.response?.status === 401) {
                navigateTo("/login");
            }
            console.error(" ไม่สามารถลบบิลได้", error);
            return null;
            }
        },
        
        
    }
})
