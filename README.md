# shop-example

A Bit workspace the way most teams have one: components tracked in `.bitmap`, exported to bit.cloud by `bitx ci`.
Every component is released to the Bit Cloud scope [**cocycles.shop-example**](https://bit.cloud/cocycles/shop-example).

| Component | Env | What it is |
|---|---|---|
| `utils/format-price` | node | formats cents as a localized price |
| `ui/price-tag` | react | a price, with the price before a discount |
| `ui/sale-tag` | react | a small "-20%" tag for discounted products |
| `ui/product-card` | react | a product with its price tag and an "Add to cart" button |
| `hooks/use-cart` | react hook | a cart: add, remove, count, total |
| `apps/storefront` | react app | a small shop built from the above |

## Try it

You need Node 22+ and git.

```sh
npm i -g @cocycles/bitx    # or: brew install cocycles/tap/bitx

git clone https://github.com/Cocycles/shop-example
cd shop-example
bitx install        # packages, components linked and compiled

bitx status         # what's new or modified (a fresh clone: clean)
bitx graph          # who depends on what
bitx build -u       # every component built the way CI builds it: compile, test, lint, schema, previews
bitx start          # the workspace UI: each component's docs, previews and API
bitx run storefront # the app
```

Without `-u`, `bitx build`, `bitx test` and `bitx check-types` cover only new and modified components, so a fresh
clone has nothing to do. Change a component to see that.

## CI

Every pull request gets a lane and a "bitx" check with the components it changes and who they affect; a merge to
`main` tags and exports them, and commits the new versions in `.bitmap` back to `main`
([`.github/workflows/bit.yml`](.github/workflows/bit.yml), written by `bitx ci init`).
