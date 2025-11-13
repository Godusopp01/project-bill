import { reactive, computed } from 'vue'
import axios from 'axios'

let iziToast: any = null

async function initToast() {
  if (!iziToast) {
    const module = await import('izitoast')
    iziToast = module.default || module
    await import('izitoast/dist/css/iziToast.min.css')
  }
}

export function useAddBill() {
  const form = reactive({
    type_bill: '',
    name_bill: '',
    customer_name: '',
    date: '',
    products: [
      { name: '', price: 0, amount: 0 }
    ],
    sum_amount: 0,
    sum_total: 0,
    status: '',
  })

  const totalAmount = computed(() => form.products.reduce((sum, p) => sum + Number(p.amount), 0))
  const totalPrice = computed(() => form.products.reduce((sum, p) => sum + Number(p.price) * Number(p.amount), 0))

  const addProduct = () => {
    if (form.products.length < 5) {
      form.products.push({ name: '', price: 0, amount: 0 })
    }
  }
  
  const removeProduct = (index: number) => form.products.splice(index, 1)
  const clearForm = () => {
    form.type_bill = ''
    form.name_bill = ''
    form.customer_name = ''
    form.date = ''
    form.products = [{ name: '', price: 0, amount: 0 }]
    form.sum_amount = 0
    form.sum_total = 0
    form.status = ''
  }

  const submitForm = async (status: 'ผ่าน' | 'ฉบับร่าง' = 'ผ่าน') => {
    form.sum_amount = totalAmount.value
    form.sum_total = totalPrice.value
    form.status = status

    await initToast()
    const token = localStorage.getItem('access_token') || sessionStorage.getItem('access_token')
    const userId = localStorage.getItem('userId') || sessionStorage.getItem('userId')

    if (!token) {
      iziToast.error({ 
        title: 'Authentication Required', 
        message: 'กรุณาเข้าสู่ระบบก่อนสร้างบิล', 
        position: 'topRight' 
      })
      throw new Error('No authentication token found')
    }
    
    console.log('=== Submit Bill Debug ===')
    console.log('Token exists:', !!token)
    console.log('User ID:', userId)
    console.log('Customer name:', form.customer_name)

    const dateObj = new Date(form.date)
    if (isNaN(dateObj.getTime())) {
      iziToast.error({
        title: 'Invalid Date',
        message: 'วันที่ไม่ถูกต้อง กรุณาเลือกวันที่ใหม่',
        position: 'topRight'
      })
      throw new Error('Invalid date')
    }

    const payload = {
      type_bill: form.type_bill.trim(),
      name_bill: form.name_bill.trim(),
      customer_name: String(form.customer_name).trim(),
      date: dateObj.toISOString(), 
      products: form.products.map((p) => ({
        name: String(p.name).trim(),
        price: Number(p.price),
        amount: Number(p.amount),
      })),
      sum_amount: Number(form.sum_amount),
      sum_total: Number(form.sum_total),
      status: status,
      // create_by: Number(userId)
    }
    
    console.log('Payload:', JSON.stringify(payload, null, 2))

    try {
      const res = await axios.post('https://apiv2.detectivedocs.xyz/bills/create', payload, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      })
      
      console.log('Response:', res.data)
      
      const successMessage = status === 'ฉบับร่าง' ? 'บันทึกฉบับร่างสำเร็จ!' : 'สร้างบิลสำเร็จ!'
      iziToast.success({ 
        title: 'Success', 
        message: successMessage, 
        position: 'topRight'
      })
    
      return res.data
      
    } catch (err: any) {
      console.error('=== API Error ===')
      console.error('Status:', err.response?.status)
      console.error('Response:', err.response?.data)
      console.error('Full error:', err)
      
      const msg = err.response?.data?.message || err.message || 'ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้'
      
      await initToast()
      iziToast.error({ 
        title: 'Error', 
        message: msg, 
        position: 'topRight' 
      })
      
      throw err
    }
  }

  return {
    form,
    totalAmount,
    totalPrice,
    addProduct,
    removeProduct,
    submitForm,
    clearForm
  }
}