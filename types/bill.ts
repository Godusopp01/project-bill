export interface Bill{
  customer_id: string;
  id: number;
  title: string;
  description: string;
  amount: string; 
  status: string;
  create_by: number;
  created_at: string | null;
  updated_at: string | null;
  deleted_at: string | null;
  payment_method?: string
  date?: string | null
}
export interface BillResponse {
  bill: Bill[];
  total: number;
  page: number;
  limit: number;
}
export interface BillUbdateRequest {
  id: number;
  title?: string;
  description?: string;
  amount?: string; 
  status?: string;
}
export interface BillUI {
  id: number;
  name: string;
  amount: number;
  duedate: string;
  status: string;
}
