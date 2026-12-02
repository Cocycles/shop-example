import { useMemo, useState } from 'react';

export type CartItem = { id: string; name: string; cents: number; quantity: number };

/**
 * Keeps a shopping cart: add and remove items, with the item count and total in cents.
 * Adding an item that's already in the cart raises its quantity.
 */
export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  const add = (item: Omit<CartItem, 'quantity'>) =>
    setItems((current) => {
      const existing = current.find((i) => i.id === item.id);
      if (!existing) return [...current, { ...item, quantity: 1 }];
      return current.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
    });

  const remove = (id: string) => setItems((current) => current.filter((i) => i.id !== id));

  const { count, totalCents } = useMemo(
    () => ({
      count: items.reduce((n, i) => n + i.quantity, 0),
      totalCents: items.reduce((n, i) => n + i.cents * i.quantity, 0),
    }),
    [items]
  );

  return { items, add, remove, count, totalCents };
}
