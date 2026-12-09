export type BadgeProps = {
  /** the badge's text, e.g. "New" or "-20%" */
  label: string;
  /** the background color (default: a soft red) */
  color?: string;
};

/** A small label on a product, e.g. "New" or "Sale". */
export function Badge({ label, color = '#e5484d' }: BadgeProps) {
  return (
    <span style={{ background: color, color: 'white', borderRadius: 999, padding: '2px 8px', fontSize: 12, fontWeight: 600 }}>
      {label}
    </span>
  );
}
