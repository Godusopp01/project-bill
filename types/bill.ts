
export interface ProductItem {
  name: string;
  price: number;
  amount: number;
}


export interface BillUpdateRequest {
  type_bill?: string;       
  name_bill?: string;       
  customer_name?: string;   
  date?: string;            
  products?: ProductItem[]; 
  sum_amount?: number;      
  sum_total?: number | string;       
  status?: string;
  customer_id?: number;          
}

export interface Bill {
  id: number;
  customer_id?: number;
  type_bill?: string;
  name_bill?: string;
  customer_name?: string;
  products?: ProductItem[];
  sum_amount?: number;
  sum_total?: number;
  status: string;
  amount?: string;
  title?: string;
  description?: string;
  create_by: number;
  created_at: string | null;
  updated_at: string | null;
  deleted_at: string | null;
  payment_method?: string;
  date?: string | null;
}

export interface BillResponse {
  bill: Bill[];
  total: number;
  page: number;
  limit: number;
  count: number;
}


export interface BillUI {
  id: number;
  name: string;
  amount: number;
  duedate: string;
  status: string;
  type_bill?: string;
}
