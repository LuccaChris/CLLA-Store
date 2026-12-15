export type CartProduct = { id: string; name: string; priceInCents: number };
export type CartItem = CartProduct & { quantity: number };

export function setQuantity(items: CartItem[], id: string, quantity: number): CartItem[] {
  if (!Number.isSafeInteger(quantity) || quantity < 0) return items;
  if (quantity === 0) return items.filter((item) => item.id !== id);
  return items.map((item) => item.id === id ? { ...item, quantity } : item);
}

export function addItem(items: CartItem[], product: CartProduct): CartItem[] {
  const existing = items.find((item) => item.id === product.id);
  return existing
    ? setQuantity(items, product.id, existing.quantity + 1)
    : [...items, { id: product.id, name: product.name, priceInCents: product.priceInCents, quantity: 1 }];
}

export function cartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.priceInCents * item.quantity, 0);
}

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const formatPrice = (cents: number) => currency.format(cents / 100);
