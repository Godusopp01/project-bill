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
  payment?: string
  bank?: string
  account?: string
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
    currentUser: null as CreatedByUser | null,
  }),

  actions: {
   
    decodeToken(token: string): CreatedByUser | null {
      try {
        
        const parts = token.split('.')
        const base64Url = parts[1] 

        
        if (!base64Url) {
          console.error('Invalid token format: Missing payload.')
          return null
        }
        
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
        const jsonPayload = decodeURIComponent(
          atob(base64)
            .split('')
            .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        )
        
        const payload = JSON.parse(jsonPayload)
        console.log('Decoded token payload:', payload)

      
        if (payload.exp && Date.now() >= payload.exp * 1000) {
          console.warn('Token has expired.')
          localStorage.removeItem('access_token') 
          return null
        }
        
   
        return {
          id: payload.id,
          username: payload.username,
          email: payload.email,
          firstname: payload.firstname || '',
          lastname: payload.lastname || '',
          role: payload.role,
          created_at: payload.created_at || '',
          updated_at: payload.updated_at || '',
        }
      } catch (err) {
        console.error('Failed to decode token:', err)
        return null
      }
    },

    async fetchCurrentUser() {
   
      if (process.server) return null

      const token = localStorage.getItem('access_token')
      if (!token) {
        console.warn('No access token found.')
        this.currentUser = null
        return null
      }

  
      this.currentUser = this.decodeToken(token)
      
      if (this.currentUser) {
        console.log(' Current user from token:', this.currentUser)
        return this.currentUser
      }

      console.error(' Failed to decode user from token')
      return null
    },

    async fetchCustomersFromAPI() {
      if (process.server) return

      const token = localStorage.getItem('access_token')
      if (!token) {
        console.warn('Cannot fetch customers: No "access_token" in localStorage.')
        return
      }
      const currentUser = this.currentUser || await this.fetchCurrentUser()
      
      if (!currentUser) {
        console.warn('No user found from token. Cannot fetch customers.')
        return
      }

      this.isLoading = true
      try {
        const { $axios } = useNuxtApp()
        const response = await $axios.get<CustomerResponse>('/customers', {
          params: { limit: 9999 },
          headers: { Authorization: `Bearer ${token}` },
        })

        const allCustomers = response.data.data || []
        
        const myCustomers = allCustomers.filter(c => c.create_by === currentUser.id)

        console.log(`Loaded ${myCustomers.length}/${allCustomers.length} customers for user ${currentUser.id}`)

        this.customers = myCustomers
      } catch (err: any) {
        console.error('Fetch customers failed:', err.response?.data || err.message)
        this.customers = []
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
          account: customer.account,
        }

        const { $axios } = useNuxtApp()
        
        const res = await $axios.post<Customer>(
          '/customers', 
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        )

        console.log('Added customer:', res.data)

        if (this.currentUser && res.data.create_by === this.currentUser.id) {
          this.customers.push(res.data)
        } else {
          await this.fetchCustomersFromAPI()
        }
      } catch (err: any) {
        console.error('Add customer failed:', err.response?.data || err.message)
        throw err 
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
        account: customer.account,
      }

      try {
        const { $axios } = useNuxtApp()
        
        const res = await $axios.patch<Customer>(
          `/customers/${customer.id}`, 
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        )

        const index = this.customers.findIndex(c => c.id === customer.id)
        if (index !== -1) {
          this.customers.splice(index, 1, res.data)
        }
      } catch (err: any) {
        console.error('[STORE] API PATCH FAILED', err.response?.data || err.message)
        throw err 
      }
    },

    async deleteCustomerFromAPI(customerId: number) {
      if (process.server) return

      const token = localStorage.getItem('access_token')
      if (!token) {
        console.warn('Cannot delete customer: No "access_token".')
        return
      }

      try {
        const { $axios } = useNuxtApp()
        
     
        await $axios.delete(
          `/customers/${customerId}`, 
          { headers: { Authorization: `Bearer ${token}` } }
        )

       
        const index = this.customers.findIndex(c => c.id === customerId)
        if (index !== -1) {
          this.customers.splice(index, 1)
        }
      } catch (err: any) {
        console.error('[STORE] API DELETE FAILED', err.response?.data || err.message)
        throw err
      }
    },
  },
})