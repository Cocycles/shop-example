import { PriceTag } from '@cocycles/shop-example.ui.price-tag';

export type Product = {
  id: string;
  name: string;
  cents: number;
  wasCents?: number;
  /** a line under the name */
  description?: string;
  /** an emoji or a short text drawn as the product's picture */
  image?: string;
  /** the picture's background color */
  color?: string;
};

export type ProductCardProps = {
  product: Product;
  /** shows an "Add to cart" button that calls this with the product */
  onAdd?: (product: Product) => void;
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const onSale = product.wasCents !== undefined && product.wasCents > product.cents;
  return (
    <div
      style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        background: '#fff',
        border: '1px solid #e5e7eb',
        borderRadius: 16,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        maxWidth: 260,
        boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
      }}
    >
      <div
        style={{
          position: 'relative',
          height: 150,
          display: 'grid',
          placeItems: 'center',
          fontSize: 64,
          background: product.color ?? '#f3f4f6',
        }}
      >
        {product.image ?? '🛍️'}
        {onSale && (
          <span
            style={{
              position: 'absolute',
              top: 12,
              left: 12,
              background: '#c2410c',
              color: '#fff',
              borderRadius: 999,
              padding: '3px 10px',
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            Sale
          </span>
        )}
      </div>
      <div style={{ padding: 16, display: 'grid', gap: 6 }}>
        <strong style={{ fontSize: 16, color: '#111827' }}>{product.name}</strong>
        {product.description && <span style={{ fontSize: 14, color: '#6b7280' }}>{product.description}</span>}
        <PriceTag cents={product.cents} wasCents={product.wasCents} />
        {onAdd && (
          <button
            onClick={() => onAdd(product)}
            style={{
              marginTop: 6,
              border: 'none',
              borderRadius: 10,
              padding: '10px 14px',
              background: '#111827',
              color: '#fff',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Add to cart
          </button>
        )}
      </div>
    </div>
  );
}
