import { defineStore } from 'pinia'
import { useNuxtApp } from '#app'

interface CreatedByUser {
  id: number
  username: string
  email: string
  firstname: string
  lastname: string
  role: string
  created_at: string
  updated_at: string
}

interface Customer {
  id: number
  firstname: string
  lastname: string
  email: string
  phone: string
  address: string
  payment: string
  bank: string
  account: string
  
  create_by: number
  created_by: CreatedByUser
  created_at: string
  updated_at: string
  deleted_at: string | null
  paymentMethod?: any 
}

interface CustomerResponse {
  data: Customer[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export const useCustomerStore = defineStore('customer', {
  state: () => ({
    customers: [] as Customer[],
    isLoading: false,
  }),

  actions: {
    async fetchCustomersFromAPI() {
      
      if (process.server) {
        console.warn('Skipping fetchCustomers on server (plugin uses localStorage).')
        return
      }
      /*const myUserIdString = localStorage.getItem('user_id') 
      if (!myUserIdString) {
        console.warn('Cannot filter customers: No "user_id" in localStorage.')
        this.customers = []
        return 
      }
      const myUserId = parseInt(myUserIdString, 10) */

      const token = localStorage.getItem('access_token')
      if (!token) {
        console.warn('Cannot fetch customers: No "access_token" in localStorage.')
        this.customers = []
        return 
      }
      
      this.isLoading = true
      try {
        const { $axios } = useNuxtApp()
        const response = await $axios.get<CustomerResponse>('/customers', {
          params: {
            limit: 9999 
          }
        })

        const allCustomers = response.data.data || []
        /*const myCustomers = allCustomers.filter(customer => {
          return customer.create_by === myUserId
        })*/

       // console.log(`Loaded ${allCustomers.length} total, Filtered to ${myCustomers.length} for user ${myUserId}`)
       console.log(`Loaded ${allCustomers.length} total customers.`)
        
        //this.customers = myCustomers
        this.customers = allCustomers
        
      } catch (err: any) { 
        console.error('Fetch customers failed:', err.response?.data || err.message)
      } finally {
        this.isLoading = false
      }
    },

    async addCustomerToAPI(customer: Omit<Customer, 'id'>) {
      if (process.server) return 
      const token = localStorage.getItem('access_token')
      if (!token) {
        console.warn('Cannot add customer: No "access_token".')
        return
      }
      try {
        const payload = {
          firstname: customer.firstname,
          lastname: customer.lastname,
          email: customer.email,
          phone: customer.phone,
          address: customer.address,
          payment: customer.payment,
          bank: customer.bank,
          account: customer.account
       
        };

        console.log('Clean payload for AddCustomer:', payload); 

        const { $axios } = useNuxtApp() 
        const response = await $axios.post<Customer>(
          '/customers', 
          payload 
        )
        
        console.log('Added customer:', response.data)
        this.customers.push(response.data)

      } catch (err: any) {  
        console.error('Add customer failed:', err.response?.data || err.message)
      }
    },

    async updateCustomerToAPI(customer: Customer) {
      if (process.server) return 
      const token = localStorage.getItem('access_token')
      if (!token) {
        console.warn('Cannot update customer: No "access_token".')
        return
      }
      const payload = {
        firstname: customer.firstname,
        lastname: customer.lastname,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
        payment: customer.payment,
        bank: customer.bank,
        account: customer.account
      };

      try {
        const { $axios } = useNuxtApp() 
        const response = await $axios.patch<Customer>(
          `/customers/${customer.id}`, 
          payload                     
        )
        
        const index = this.customers.findIndex(c => c.id === customer.id) 
        if (index !== -1) {
          this.customers.splice(index, 1, response.data)
        }

      } catch (err: any) { 
        console.error('[STORE] API PATCH FAILED ');
        console.error('Data we ACTUALLY sent (Cleaned Payload):', payload); 
        
        if (err.response) {
          console.error('API Validation Errors:', err.response.data?.message);
          console.error('Full API Response (Data):', err.response.data); 
        } else {
          console.error('Non-API Error:', err.message);
        }
      }
    },
  },
})