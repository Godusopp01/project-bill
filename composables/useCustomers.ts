
export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  };


export const useCustomers = () => {
  const customers = useState<Customer[]>('customers', () => [
    { id: '01', firstName: 'John', lastName: 'sams', email: 'john@***', phone: '09**' , address: '123 Main St', account: '1234567890', paymentMethod:  { id: 1, label: "QR Payment", iconUrl: "/imgPayment.png" }},
    { id: '02', firstName: 'Exam', lastName: 'dp', email: 'Exam@***', phone: '08**' , address: '456 Elm St', account: '0987654321', paymentMethod:  { id: 2,  label: "Master Card", iconUrl: "/MasterCard.png" }},
    ]);


  const addCustomer = (customer: Omit<Customer, 'id'>) => {
    const newCustomer: Customer = {
      ...customer,
      id: String(customers.value.length + 1).padStart(2, '0'), 
    };
    customers.value.push(newCustomer);
  };

  const updateCustomer = (updatedData: Customer) => {
    const customerIndex = customers.value.findIndex(c => c.id === updatedData.id);

    if (customerIndex !== -1) {
    
      customers.value[customerIndex] = updatedData;
    }
   
  };

  return {
    customers,
    addCustomer,
    updateCustomer,
  };
};