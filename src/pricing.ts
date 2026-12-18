export function applyDiscount(price: number, rate: number): number {
  if (rate < 0 || rate > 1) {
    throw new RangeError("rate must be between 0 and 1");
  }
  return price * (1 - rate);
}
