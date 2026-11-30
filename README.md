# ToneVault (individual storefront)

A three-screen catalog for a high-end pre-owned / vintage guitar vault. Philippine peso prices. Demo only — no payments.

This is a solo reading of the same business idea as the group store, not a copy of that Next.js app. Instruments are graded, documented pieces with a verification label, not generic merch.

## How to run

1. Create a free Supabase project. In the SQL editor, paste `db/schema.sql`, run it, then paste and run `db/seed.sql`. Confirm eight rows in Table Editor.
2. Copy `config.example.js` to `config.js` (gitignored). Put your project URL and the **publishable / anon** key there. Never put the secret / `service_role` key in this repo.
3. Serve the folder over HTTP (double-clicking `index.html` stays blank because Babel cannot load modules from `file://`):

```bash
python3 -m http.server 3000
```

Open http://localhost:3000

## Screens

- **Home** (`#/`) — one-line pitch, three featured rows (highest price), link into the vault.
- **Vault** (`#/catalog`) — live `products` from PostgREST. Search box (`q`) and brand chips (`category`) both become query parameters. Four states: loading, empty, error + Retry, ready.
- **Instrument** (`#/instrument/:id`) — one row by `id`. Unknown id returns `200` and `[]`; the screen treats that as not found.

## Tables

`products`, `orders`, `order_items` as in the assignment. Only `products` has a SELECT policy and grant for `anon`. Orders stay empty until Finals.

Product mapping: `name` is year + brand + model + finish; `category` is the brand (Fender, Gibson, PRS); `sku` is a short vault code; `price` is pesos as a number.

The 1961 Gibson SG is stock 0 (sold-out button disabled). The 2016 PRS Custom 24 is stock 3 (low-stock mark). Availability is computed in `CatalogViewModel.js` from `stock`, not stored as a column and not decided in JSX.

## Architecture

React from a CDN. No npm, no build, no deploy.

| Layer | File | Owns |
| --- | --- | --- |
| Model | `js/CatalogModel.js` | `fetch` to `/rest/v1/products` (imports `config.js`) |
| ViewModel | `js/CatalogViewModel.js` (hook `useCatalog`) | status, items, `availabilityFromStock` |
| View | `js/Catalog.js` | one of the four states |

`js/boot.js` loads the Model as a native module (so `config.js` can `export`), then Babel-transforms the ViewModel and View files. Home and detail follow the same split (`HomeViewModel.js` / `Home.js`, `InstrumentViewModel.js` / `Instrument.js`).

## Known limitations

- Viewing is a disabled/enabled button only. Orders are not written.
- In-browser Babel prints its transformer warning. That is expected.
- Photos are Unsplash stand-ins, not studio shots of the named instruments.
- Free Supabase pauses after inactivity. Wake the project before a demo or grading.
- Capture `docs/network-list.png` and `docs/console-error.png` yourself before tagging `ia-b-v1.0` (Network on a 200 list call; Console plus the on-page error state after a broken request).
