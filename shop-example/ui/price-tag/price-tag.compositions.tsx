import { PriceTag } from './price-tag.js';

export const BasicPriceTag = () => <PriceTag cents={1999} />;

export const DiscountedPriceTag = () => <PriceTag cents={1499} wasCents={1999} />;

export const FreePriceTag = () => <PriceTag cents={0} currency="USD" />;

export const ZeroPriceTag = () => <PriceTag cents="0" />;
