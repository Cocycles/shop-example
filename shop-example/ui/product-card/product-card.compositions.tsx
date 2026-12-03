import { ProductCard, type Product } from './product-card.js';

const mug: Product = { id: 'mug', name: 'Coffee mug', description: 'Stoneware, 350 ml', cents: 1200, image: '☕', color: '#fef3c7' };
const tee: Product = { id: 'tee', name: 'T-shirt', description: 'Organic cotton', cents: 1499, wasCents: 1999, image: '👕', color: '#dbeafe' };
const cap: Product = { id: 'cap', name: 'Cap', description: 'One size', cents: 900, image: '🧢', color: '#dcfce7' };

export const BasicProductCard = () => <ProductCard product={mug} />;

export const OnSaleProductCard = () => <ProductCard product={tee} onAdd={() => {}} />;

export const ProductGrid = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, maxWidth: 840 }}>
    {[mug, tee, cap].map((p) => (
      <ProductCard key={p.id} product={p} onAdd={() => {}} />
    ))}
  </div>
);
