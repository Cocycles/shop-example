import { PriceTag } from './price-tag.js';

export const BasicPriceTag = () => <PriceTag cents={1999} />;

export const DiscountedPriceTag = () => <PriceTag cents={1499} wasCents={1999} />;

export const LargePriceTag = () => <PriceTag cents={8900} wasCents={12900} size="lg" />;

export const EuroPriceTag = () => <PriceTag cents={2450} currency="EUR" />;

export const FreePriceTag = () => <PriceTag cents={0} freeLabel="Free" />;
