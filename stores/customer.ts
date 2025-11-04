import { defineStore } from 'pinia'
import axios from 'axios'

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
      this.isLoading = true
      try {
        const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJuZXd1c2VyIiwiZW1haWwiOiJ1c2VyQGV4YW1wbGUuY29tIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3NjIyNDk1MzgsImV4cCI6MTc2MjMzNTkzOH0.iAj5U8Bf33kUuiKXazHcWcZ5TcBrDIcNeaMQ4o6LWGU'
        const response = await axios.get<CustomerResponse>(
          'https://apiv2.detectivedocs.xyz/customers',
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        )

        console.log('Loaded customers response:', response.data)
        this.customers = response.data.data || []
        console.log('Customers in state:', this.customers)
      } catch (err) {
        console.error('Fetch customers failed:', err)
      } finally {
        this.isLoading = false
      }
    },

    async addCustomerToAPI(customer: Omit<Customer, 'id'>) {
      try {
        const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJuZXd1c2VyIiwiZW1haWwiOiJ1c2VyQGV4YW1wbGUuY29tIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3NjIyNDk1MzgsImV4cCI6MTc2MjMzNTkzOH0.iAj5U8Bf33kUuiKXazHcWcZ5TcBrDIcNeaMQ4o6LWGU'
        const response = await axios.post<Customer>(
          'https://apiv2.detectivedocs.xyz/customers',
          customer,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          }
        )

        console.log('Added customer:', response.data)
        this.customers.push(response.data)
      } catch (err) {
        console.error('Add customer failed:', err)
      }
    },

    async updateCustomerToAPI(customer: Customer) {
      try {
        const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJuZXd1c2VyIiwiZW1haWwiOiJ1c2VyQGV4YW1wbGUuY29tIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3NjIyNDk1MzgsImV4cCI6MTc2MjMzNTkzOH0.iAj5U8Bf33kUuiKXazHcWcZ5TcBrDIcNeaMQ4o6LWGU'
        const response = await axios.patch<Customer>(
          `https://apiv2.detectivedocs.xyz/customers/${customer.id}`,
          customer,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          }
        )

        console.log('Updated customer:', response.data)

        const index = this.customers.findIndex((c) => c.id === customer.id)
        if (index !== -1) this.customers[index] = response.data
      } catch (err) {
        console.error('Update customer failed:', err)
      }
    },
  },
})