
interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
 
}

export const useCustomers = () => {
  const customers = useState<Customer[]>('customers', () => [
    { id: '01', firstName: 'John', lastName: 'Doe', email: 'john@***', phone: '09**' }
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