import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

export function useCustomer() {
  const customers = ref<Array<{ label: string; value: string | number }>>([])
  const rawCustomers = ref<any[]>([])
  const loadingCustomers = ref(false)
  const errorCustomers = ref('')
  const router = useRouter()

  const fetchCustomers = async (userId?: string) => {
    loadingCustomers.value = true
    errorCustomers.value = ''

    try {
      const token = localStorage.getItem('access_token') || sessionStorage.getItem('access_token')
      if (!token) {
        errorCustomers.value = 'Access token not found Please Login'
        loadingCustomers.value = false
        return []
      }
      
      const id = userId || localStorage.getItem('userId') || sessionStorage.getItem('userId')
      if (!id) {
        errorCustomers.value = 'No user ID Please Login'
        loadingCustomers.value = false
        return []
      }

      console.log('Fetching customers for user:', id)

      const response = await axios.get(
        `https://apiv2.detectivedocs.xyz/customers/user/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      let data = []

      if (Array.isArray(response.data)) {
        data = response.data
      } else if (response.data.data) {
        data = response.data.data
      } else if (response.data.customers) {
        data = response.data.customers
      }

      rawCustomers.value = data

      customers.value = data.map((customer: any) => ({
        label: customer.name || 
               customer.customer_name || 
               `${customer.firstname || ''} ${customer.lastname || ''}`.trim(),
        value: customer.id || customer._id || customer.customer_id
      }))

      console.log('Customers loaded:', customers.value.length)
      console.log('Raw customers:', rawCustomers.value.length)

      if (customers.value.length === 0) {
        errorCustomers.value = 'ไม่พบข้อมูลลูกค้า'
      }

      return customers.value

    } catch (error: any) {
      console.error('=== Fetch Customers Error ===')
      console.error('Status:', error.response?.status)
      console.error('Message:', error.message)

      if (error.response?.status === 401) {
        errorCustomers.value = 'กรุณาเข้าสู่ระบบใหม่อีกครั้ง'
        // Clear all auth data
        localStorage.removeItem('access_token')
        localStorage.removeItem('userId')
        sessionStorage.removeItem('access_token')
        sessionStorage.removeItem('userId')
      } else if (error.response?.status === 404) {
        errorCustomers.value = 'ไม่พบข้อมูลลูกค้าสำหรับผู้ใช้นี้'
      } else {
        errorCustomers.value = error.message || 'ไม่สามารถโหลดข้อมูลลูกค้าได้'
      }
      
      customers.value = []
      rawCustomers.value = []
      throw error
      
    } finally {
      loadingCustomers.value = false
    }
  }

  const getCustomerById = (id: string | number) => {
    console.log('Finding customer with ID:', id, 'Type:', typeof id)
    
    const found = rawCustomers.value.find(c => {
      const customerId = c.id || c._id || c.customer_id
      // Use loose equality to match "57" == 57
      return customerId == id || String(customerId) === String(id)
    })
    
    if (found) {
      console.log('Customer found:', found.firstname || found.name)
    } else {
      console.warn('Customer not found for ID:', id)
      console.log('Available IDs:', rawCustomers.value.map(c => c.id || c._id))
    }
    
    return found
  }

  const resetCustomers = () => {
    customers.value = []
    rawCustomers.value = []
    errorCustomers.value = ''
    loadingCustomers.value = false
  }

  return {
    customers,
    rawCustomers,
    loadingCustomers,
    errorCustomers,
    fetchCustomers,
    getCustomerById,
    resetCustomers,
  }
}