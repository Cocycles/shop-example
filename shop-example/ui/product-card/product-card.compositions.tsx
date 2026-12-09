import { ProductCard } from './product-card.js';

export const BasicProductCard = () => <ProductCard product={{ id: 'mug', name: 'Coffee mug', cents: 1200 }} />;

export const OnSaleProductCard = () => (
  <ProductCard product={{ id: 'tee', name: 'T-shirt', cents: 1499, wasCents: 1999 }} onAdd={() => {}} />
);

export const SoldOutProductCard = () => (
  <ProductCard product={{ id: 'mug', name: 'Coffee mug', cents: 1200, soldOut: true }} onAdd={() => {}} />
);
