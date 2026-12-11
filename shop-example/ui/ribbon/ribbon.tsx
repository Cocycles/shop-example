import type { ReactNode } from 'react';

export type RibbonProps = {
  /** the ribbon's text, e.g. "New" or "-20%" */
  children?: ReactNode;
  /** the ribbon's color */
  color?: string;
};

/**
 * A corner ribbon for a product card: "New", "Sale", "-20%".
 */
export function Ribbon({ children, color = '#e11d48' }: RibbonProps) {
  return (
    <span style={{ position: 'absolute', top: 8, right: -4, background: color, color: 'white', padding: '2px 8px', fontSize: 12 }}>
      {children}
    </span>
  );
}
