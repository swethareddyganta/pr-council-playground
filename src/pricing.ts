export function applyDiscount(price: number, rate: number): number {
  const discounted = price * (1 - rate);
  return Math.round(discounted);
}
