/** In-memory stand-in for a database so the report module has something to call. */

type Customer = { id: string; name: string };
type Order = { id: string; customerId: string; total: number };

const customers: Customer[] = [
  { id: "c1", name: "Ada" },
  { id: "c2", name: "Grace" },
];
const orders: Order[] = [
  { id: "o1", customerId: "c1", total: 120 },
  { id: "o2", customerId: "c1", total: 80 },
  { id: "o3", customerId: "c2", total: 40 },
];

export const db = {
  customers: {
    async findById(id: string): Promise<Customer | undefined> {
      return customers.find((c) => c.id === id);
    },
    async findByIds(ids: string[]): Promise<Customer[]> {
      return customers.filter((c) => ids.includes(c.id));
    },
  },
  orders: {
    async findByCustomer(customerId: string): Promise<Order[]> {
      return orders.filter((o) => o.customerId === customerId);
    },
    async findByCustomers(customerIds: string[]): Promise<Order[]> {
      return orders.filter((o) => customerIds.includes(o.customerId));
    },
  },
};
