# Storefront Adapter Pilot

Use this generated adapter bundle to keep Pass 2 small.

## Required first edits

1. Import the generated CSS once: `import "~/assets/css/storefront-studio-design.css";`
2. Read the design plan at `.storefront-studio/design/design.json`.
3. Compose pages using the adapter components listed below instead of recreating their markup or CSS.

## Components

- `navigation/minimal-header` (chrome-header): `app/components/storefront-studio/navigation/minimal-header/shopware-adapter.vue`
- `cart/editorial-cart` (shopware-cart): `app/components/storefront-studio/cart/editorial-cart/shopware-adapter.vue`
- `heroes/fullbleed-hero` (shopware-adapter): `app/components/storefront-studio/heroes/fullbleed-hero/shopware-adapter.vue`
- `editorial/manifesto` (shopware-adapter): `app/components/storefront-studio/editorial/manifesto/shopware-adapter.vue`
- `cards/portrait-spotlight` (shopware-product-list): `app/components/storefront-studio/cards/portrait-spotlight/shopware-adapter.vue`
- `features/value-props` (shopware-adapter): `app/components/storefront-studio/features/value-props/shopware-adapter.vue`
- `story/opening-line` (shopware-adapter): `app/components/storefront-studio/story/opening-line/shopware-adapter.vue`
- `newsletter/oversized-signup` (shopware-adapter): `app/components/storefront-studio/newsletter/oversized-signup/shopware-adapter.vue`
- `footers/mega-footer` (shopware-adapter): `app/components/storefront-studio/footers/mega-footer/shopware-adapter.vue`
- `cards/quiet-grid` (shopware-product-list): `app/components/storefront-studio/cards/quiet-grid/shopware-adapter.vue`
- `search/refined-search` (shopware-search-form): `app/components/storefront-studio/search/refined-search/shopware-adapter.vue`
- `product-hero/editorial-product-hero` (shopware-product-hero): `app/components/storefront-studio/product-hero/editorial-product-hero/shopware-adapter.vue`
- `product/product-summary` (shopware-product-detail): `app/components/storefront-studio/product/product-summary/shopware-adapter.vue`
- `product/product-gallery` (shopware-adapter): `app/components/storefront-studio/product/product-gallery/shopware-adapter.vue`
- `story/author-bio` (shopware-adapter): `app/components/storefront-studio/story/author-bio/shopware-adapter.vue`

## Suggested page wiring

- Landing/home: render the hero adapter with the selected design fields.
- Category/listing: pass Shopware listing products into product-list adapters.
- Product detail: pass the current Shopware product into product-detail adapters.

Builder-managed route, chrome, component, field, and data-binding changes must be represented in Storefront Source (`design.json`, user components, and referenced storefront assets). Treat generated Nuxt materialization files such as adapter components, route shells, generated layout chrome, and generated adapter CSS as disposable output rather than durable customization targets.
