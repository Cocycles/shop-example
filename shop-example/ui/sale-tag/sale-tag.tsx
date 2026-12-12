export type SaleTagProps = {
  /** the discount, in percent, e.g. 20 for "-20%" */
  percent: number;
};

/** A small "-20%" tag for discounted products. */
export function SaleTag({ percent }: SaleTagProps) {
  return <span style={{ background: '#16a34a', color: 'white', borderRadius: 4, padding: '0 6px', fontSize: 12 }}>-{percent}%</span>;
}
