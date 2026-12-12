# shop-example

A Bit workspace the way most teams have one: components tracked in `.bitmap`, exported to bit.cloud by `bitx ci`.

| Component | Env | What it is |
|---|---|---|
| `utils/format-price` | node | formats cents as a localized price |
| `ui/price-tag` | react | a price, with the price before a discount |
| `ui/product-card` | react | a product with its price tag and an "Add to cart" button |
| `hooks/use-cart` | react hook | a cart: add, remove, count, total |
| `apps/storefront` | react app | a small shop built from the above |

```sh
npm i -g @cocycles/bitx
bitx install
bitx build          # compile, test, schema, previews
bitx run storefront # the app
bitx graph          # who depends on what
```

Every pull request gets a lane and a "Bit" check with the components it changes and who they affect; a merge to
`main` tags and exports them (`.github/workflows/bit.yml`, written by `bitx ci init`).

The shop's components are released by Bit CI on merge.

Releases: Bit CI tags on merge.
