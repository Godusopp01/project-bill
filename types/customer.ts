// types/customer.ts
export interface Customer {
  id: number
  email: string
  firstname: string      
  lastname: string
  phone: string
  address: string
  payment: string
  bank: string
  account: string
  create_by?: number
  created_by?: {
    id: number
    username: string
    email: string
    firstname: string
    lastname: string
    role: string
    created_at: string
    updated_at: string
  }
  created_at: string
  updated_at: string
  deleted_at: string | null
}