
interface Customer {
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
    ]);


  const addCustomer = (customer: Omit<Customer, 'id'>) => {
    const newCustomer: Customer = {
      ...customer,
      id: String(customers.value.length + 1).padStart(2, '0'), 
    };
    customers.value.push(newCustomer);
  };

  return {
    customers,
    addCustomer,
  };
};