import { PriceTag } from '@cocycles/shop-example.ui.price-tag';

export type Product = {
  id: string;
  name: string;
  cents: number;
  wasCents?: number;
  /** none left: the add button is disabled and reads "Sold out" */
  soldOut?: boolean;
};

export type ProductCardProps = {
  product: Product;
  onAdd?: (product: Product) => void;
  /** the add button's visible text (default: "Add to cart"), e.g. "Add to bag" */
  addLabel?: string;
};

export function ProductCard({ product, onAdd, addLabel = 'Add to cart' }: ProductCardProps) {
  return (
    <div style={{ border: '1px solid #eee', borderRadius: 12, padding: 16, display: 'grid', gap: 8 }}>
      <strong title={product.name} style={{ fontSize: 16 }}>{product.name}</strong>
      <PriceTag cents={product.cents} wasCents={product.wasCents} />
      {onAdd && (
        <button disabled={product.soldOut} aria-label={`${addLabel}: ${product.name}`} onClick={() => onAdd(product)}>
          {product.soldOut ? 'Sold out' : addLabel}
        </button>
      )}
    </div>
  );
}
