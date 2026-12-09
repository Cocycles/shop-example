import { Routes, Route, Link } from 'react-router-dom';
import { ProductCard, type Product } from '@cocycles/shop-example.ui.product-card';
import { PriceTag } from '@cocycles/shop-example.ui.price-tag';
import { useCart } from '@cocycles/shop-example.hooks.use-cart';

const page = { fontFamily: 'system-ui, -apple-system, sans-serif', maxWidth: 720, margin: '0 auto', padding: '48px 24px', color: '#1a1a1a' } as const;

export const products: Product[] = [
  { id: 'mug', name: 'Coffee mug (12 oz)', cents: 1200 },
  { id: 'tee', name: 'T-shirt', cents: 1499, wasCents: 1999 },
  { id: 'cap', name: 'Cap', cents: 900 },
  { id: 'tote', name: 'Tote bag', cents: 1100 },
];

export function Storefront() {
  const cart = useCart();
  const header = (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
      <Link to="/" style={{ fontSize: 24, fontWeight: 700, color: 'inherit', textDecoration: 'none' }}>Shop</Link>
      <Link to="/cart">Cart ({cart.count}{cart.count > 0 ? ` · ${(cart.totalCents / 100).toFixed(2)}` : ''})</Link>
    </header>
  );
  return (
    <div style={page}>
      {header}
      <Routes>
        <Route
          path="/"
          element={
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
              {products.map((p) => (
                <ProductCard key={p.id} product={p} onAdd={cart.add} />
              ))}
            </div>
          }
        />
        <Route
          path="/cart"
          element={
            <div>
              {cart.items.length === 0 && <p>Your cart is empty. <Link to="/">Keep shopping</Link></p>}
              {cart.items.map((i) => (
                <div key={i.id} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 8 }}>
                  <span>{i.quantity} × {i.name}</span>
                  <PriceTag cents={i.cents * i.quantity} />
                  <button onClick={() => cart.remove(i.id)}>Remove</button>
                </div>
              ))}
              <p>
                Total: <PriceTag cents={cart.totalCents} />
              </p>
            </div>
          }
        />
      </Routes>
    </div>
  );
}
