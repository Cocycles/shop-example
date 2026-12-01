import { PriceTag } from '@cocycles/shop-example.ui.price-tag';

export type Product = {
  id: string;
  name: string;
  cents: number;
  wasCents?: number;
};

export type ProductCardProps = {
  product: Product;
  onAdd?: (product: Product) => void;
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <div style={{ border: '1px solid #eee', borderRadius: 12, padding: 16, display: 'grid', gap: 8 }}>
      <strong>{product.name}</strong>
      <PriceTag cents={product.cents} wasCents={product.wasCents} />
      {onAdd && <button onClick={() => onAdd(product)}>Add to cart</button>}
    </div>
  );
}
