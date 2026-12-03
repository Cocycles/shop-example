import { useCart } from './use-cart.js';

const products = [
  { id: 'mug', name: '☕ Coffee mug', cents: 1200 },
  { id: 'tee', name: '👕 T-shirt', cents: 1499 },
  { id: 'cap', name: '🧢 Cap', cents: 900 },
];

const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;
const button = { border: '1px solid #e5e7eb', background: '#fff', borderRadius: 8, padding: '6px 10px', cursor: 'pointer' } as const;

/** Add products and drop lines: the count and total follow. Adding a product twice raises its quantity. */
export const MiniCart = () => {
  const cart = useCart();
  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', maxWidth: 360, display: 'grid', gap: 16 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {products.map((p) => (
          <button key={p.id} style={button} onClick={() => cart.add(p)}>
            + {p.name}
          </button>
        ))}
      </div>
      <div style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: 16 }}>
        {cart.items.length === 0 && <div style={{ color: '#6b7280' }}>The cart is empty.</div>}
        {cart.items.map((i) => (
          <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0' }}>
            <span>
              {i.quantity} × {i.name}
            </span>
            <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              {money(i.cents * i.quantity)}
              <button style={button} onClick={() => cart.remove(i.id)} aria-label={`drop ${i.name}`}>
                ✕
              </button>
            </span>
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #e5e7eb', marginTop: 8, paddingTop: 10, fontWeight: 700 }}>
          <span>{cart.count} items</span>
          <span>{money(cart.totalCents)}</span>
        </div>
      </div>
    </div>
  );
};
