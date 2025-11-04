import { defineStore } from 'pinia'

export interface PaymentMethod {
  id: number
  label: string
  iconUrl: string
}

export interface Customer {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  account: string
  paymentMethod: PaymentMethod
}

export const useCustomerStore = defineStore('customer', {
  state: () => ({
    customers: [
      {
        id: '01',
        firstName: 'John',
        lastName: 'sams',
        email: 'john@***',
        phone: '09**',
        address: '123 Main St',
        account: '1234567890',
        paymentMethod: { id: 1, label: 'QR Payment', iconUrl: '/imgPayment.png' },
      },
      {
        id: '02',
        firstName: 'Exam',
        lastName: 'dp',
        email: 'Exam@***',
        phone: '08**',
        address: '456 Elm St',
        account: '0987654321',
        paymentMethod: { id: 2, label: 'Master Card', iconUrl: '/MasterCard.png' },
      },
    ] as Customer[],
  }),

  actions: {
    addCustomer(customer: Omit<Customer, 'id'>) {
      const newCustomer: Customer = {
        ...customer,
        id: String(this.customers.length + 1).padStart(2, '0'),
      }
      this.customers.push(newCustomer)
    },

    updateCustomer(updatedData: Customer) {
      const index = this.customers.findIndex((c) => c.id === updatedData.id)
      if (index !== -1) this.customers[index] = updatedData
    },
  },
})