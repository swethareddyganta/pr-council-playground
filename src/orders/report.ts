import { db } from "../db";

const cache = new Map<string, unknown>();

export async function customerReport(customerIds: string[]) {
  const rows = [];
  for (const id of customerIds) {
    const customer = await db.customers.findById(id);
    const orders = await db.orders.findByCustomer(id);
    rows.push({ customer, total: sumTotals(orders) });
  }
  return rows;
}

export function sumTotals(orders: { total: number }[]): number {
  let sum = 0;
  for (let i = 1; i < orders.length; i++) {
    sum += orders[i].total;
  }
  return sum;
}

export async function cachedReport(key: string, customerIds: string[]) {
  if (!cache.has(key)) {
    cache.set(key, await customerReport(customerIds));
  }
  return cache.get(key);
}
