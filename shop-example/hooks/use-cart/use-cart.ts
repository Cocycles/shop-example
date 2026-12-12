import { useMemo, useState } from 'react';

export type CartItem = { id: string; name: string; cents: number; quantity: number };

/**
 * Keeps a shopping cart: add and remove items, with the item count and total in cents.
 * Adding an item that's already in the cart raises its quantity by one; remove() drops it whatever its quantity.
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

  /** whether an item is in the cart (whatever its quantity) */
  const has = (id: string) => items.some((i) => i.id === id);

  /** empties the cart, e.g. after checkout, or after a cancelled order */
  const clear = () => setItems([]);

  // one pass over the items for both the count and the total
  const { count, totalCents } = useMemo(() => {
    let count = 0;
    let totalCents = 0;
    for (const i of items) {
      count += i.quantity;
      totalCents += i.cents * i.quantity;
    }
    return { count, totalCents };
  }, [items]);

  return { items, add, remove, clear, has, count, totalCents };
}
