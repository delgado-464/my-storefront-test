# AGENTS.md — Shopware Composable Frontend Workspace

You are modifying a **Shopware Composable Frontend (CFE)** built with **Nuxt 4, Vue 3, TypeScript, and UnoCSS**.
The storefront connects to a Shopware 6 backend via the **Store API**.

## Project Structure

```
app/
├── pages/              File-based routing (Nuxt)
│   ├── [...all].vue        Catch-all route — resolves SEO URLs via Store API
│   ├── search.vue          Product search results
│   ├── wishlist.vue         Wishlist page
│   ├── checkout/            Checkout flow (cart, confirm, success)
│   └── account/             Customer account (profile, orders, addresses)
├── components/          Vue components organized by domain
│   ├── layout/              Header, Footer, SideMenu, MiniCart, Notifications
│   ├── checkout/            PaymentMethods, ShippingMethods, SummaryBox
│   ├── account/             LoginForm, RegistrationForm, order details
│   ├── form/                BaseButton, BaseInput, BaseDropdown, Checkbox, etc.
│   ├── shared/              Modal, Pagination, Price, DataTextRow
│   ├── product/             WishlistIcon
│   ├── wishlist/            ProductTile, ProductTileSkeleton
│   ├── search/              Suggest
│   ├── Frontend*.vue        Page-type components (NavigationPage, DetailPage, LandingPage)
│   └── LoginForm.vue        Global login form
├── composables/         Project-specific composables
│   ├── useAuthGuard.ts      Route protection for authenticated pages
│   ├── useModal.ts          Modal state management
│   ├── useTemplateCheckout.ts   Checkout flow logic
│   └── useProductJsonLD.ts  Structured data for products
├── layouts/             Nuxt layouts
│   ├── default.vue          Standard layout (header + footer)
│   ├── checkout.vue         Minimal checkout layout
│   └── account.vue          Account layout with sidebar menu
├── assets/icons/        SVG icons (used via @nuxt/icon with "shopware" prefix)
└── utils/               Validation rules (Regle)
i18n/                    Translations (en-GB, de-DE)
api-types/               Generated Shopware Store API TypeScript types
```

## Shopware Composables SDK

All store interactions use composables from `@shopware/composables`. They are **auto-imported** by the Nuxt module.

### Product & Catalog
- `useProduct()` — product context/state within a product detail page
- `useProductSearch()` — fetch a product by ID (returns product + configurator)
- `useProductSearchSuggest()` — search suggestions for autocomplete
- `useProductPrice()` — display logic for prices (gross/net, from-price, tier prices)
- `useProductConfigurator()` — variant selection (color, size, etc.)
- `useProductAssociations()` — cross-sells, reviews, accessories
- `useProductReviews()` — product review listing and submission

### Cart & Checkout
- `useCart()` — cart state: `refreshCart()`, `addProduct()`, `removeItem()`, `changeProductQuantity()`, `totalPrice`, `cartItems`, `cartErrors`
- `useCartItem()` — single item operations within the cart
- `useAddToCart()` — add-to-cart action with quantity
- `useCheckout()` — `getShippingMethods()`, `getPaymentMethods()`, `setShippingMethod()`, `setPaymentMethod()`, `createOrder()`

### Navigation & Routing
- `useNavigation()` — loads navigation tree (main-navigation, footer-navigation, service-navigation)
- `useNavigationContext()` — resolves routeName + foreignKey from current SEO URL
- `useNavigationSearch()` — `resolvePath(path)` converts URL to route config
- `useBreadcrumbs()` — breadcrumb chain for current page

### Listings & Search
- `useListing()` — product listing with `search()`, `getElements`, `sorting`, `pagination`, `filtering`; types: `categoryListing` and `productSearchListing`

### User & Account
- `useUser()` — `login()`, `register()` (incl. guest), `logout()`, `isLoggedIn`, `user`
- `useAddress()` — address CRUD, set default billing/shipping
- `useCustomerOrders()` — order history
- `useCustomerPassword()` — change password

### Context & Session
- `useShopwareContext()` — API client access
- `useSessionContext()` — current language, currency, country, payment/shipping method
- `useInternationalization()` — language switching

### Wishlist
- `useWishlist()` — add/remove/check wishlist items
- `useLocalWishlist()` — localStorage-based (guest users)
- `useSyncWishlist()` — server-synced (logged-in users)

### Other
- `useCountries()`, `useSalutations()` — form select options
- `useNotifications()` — toast notifications
- `usePrice()` — price formatting
- `useOrderDetails()`, `useOrderPayment()` — order detail views

## Helper Functions (`@shopware/helpers`)

Auto-imported utilities:
- **Product**: `getProductName()`, `getMainImageUrl()`, `getProductUrl()`, `getProductRoute()`
- **Media**: `getBiggestThumbnailUrl()`, `getSmallestThumbnailUrl()`, `getSrcSetForMedia()`
- **Category**: `getCategoryUrl()`, `getCategoryBreadcrumbs()`, `getCategoryRoute()`
- **Price**: `getFormattedPrice()`

## API Client

The API client (`@shopware/api-client`) is pre-configured by the Nuxt module. Access it via:

```typescript
const { apiClient } = useShopwareContext();
const response = await apiClient.invoke("readProduct post /product", { body: { limit: 10 } });
```

For available endpoints, see `docs/store-api-summary.json` in this workspace.
For TypeScript types, see `api-types/storeApiTypes.d.ts`.

## Styling

- **Framework**: UnoCSS with Tailwind-compatible utility classes
- Use utility classes: `class="flex items-center gap-4 p-6 bg-white rounded-lg shadow-md"`
- Responsive: `sm:`, `md:`, `lg:`, `xl:` prefixes
- Dark mode: Not configured (do not add)
- Custom icons: `<Icon name="shopware:shopping-cart" />` (see `app/assets/icons/`)
- Prefer utility classes over `<style>` blocks
- Use CSS custom properties for theme values when available

## Routing

### SEO URL Resolution (catch-all route `[...all].vue`)
The catch-all page resolves Shopware SEO URLs:
1. Path hits `[...all].vue`
2. `useNavigationSearch().resolvePath()` queries Store API
3. Returns `{ routeName, foreignKey }` — one of:
   - `frontend.navigation.page` → renders `FrontendNavigationPage` (category/listing)
   - `frontend.detail.page` → renders `FrontendDetailPage` (product)
   - `frontend.landing.page` → renders `FrontendLandingPage` (landing page)

### Static Routes
- `/checkout/cart`, `/checkout`, `/checkout/success/[id]` — checkout flow (CSR only)
- `/account/**` — customer account pages (CSR only)
- `/search` — search results
- `/wishlist` — wishlist

## Rules

1. Do **NOT** modify `nuxt.config.ts` module list or Shopware API configuration
2. Do **NOT** install new npm packages or modify `package.json`
3. Do **NOT** modify files in `node_modules/`, `.nuxt/`, or `api-types/`
4. Do **NOT** modify files in `.output/`, `.studio-preview/`, nested `.git/`, or copied agent resources inside `.agents/`
5. For builder-managed storefront surfaces, durable section, chrome, component, field, and data-binding changes must live in Storefront Source (`.storefront-studio/design/design.json`, `.storefront-studio/storefront/user-components/**`, and referenced durable assets), not generated Nuxt materialization files. When existing component fields cannot faithfully represent a requested section, follow the `storefront-source-component-creation` repository skill and create/use a custom user component instead of forcing an awkward stock-component fallback.
6. When changing translations, update only the exact locale files needed, preserve their existing formatting, use real translated copy, and place the change in the locale path the touched component actually reads from
7. Avoid raw Vue I18n special syntax in locale strings. Never leave a literal `@` in locale text unless it uses valid Vue I18n syntax such as `\\@`, `{'@'}`, `@:linked.key`, or `@.modifier:{'linked.key'}`
8. If you directly edit any file under `i18n/`, run `bun run validate:i18n` immediately afterwards before continuing with other work
9. Make sure each changed translation key is actually used by the component you edited so the user can see the new copy in the UI
10. When changing a logo, also verify the consuming components use the correct placement, size, and variant for each context such as header, footer, or checkout
11. Keep `public/storefront-llms.json`, `public/llms.txt`, and `public/llms-full.txt` aligned with the storefront. Whenever you learn merchant brand details from brand detection, user prompts, reference pages, screenshots, source assets, or storefront content, update `public/storefront-llms.json` before finishing. Brand details include the merchant/brand name, tagline, positioning, audiences, brand traits, tone of voice, visual identity, product focus, canonical URL, featured categories, featured products, and any other high-signal context an LLM should know. After updating the metadata, run `bun run generate:llms` so both `llms.txt` and `llms-full.txt` reflect the latest brand state. `llms-full.txt` may include the public Shopware Store API access key, but never include Admin API credentials, user secrets, private backend tokens, or integration secrets.
12. For any major visible storefront change, finish by capturing fresh preview screenshots with the `request_preview_screenshot` MCP tool and review them through the `preview-design-verification` repository skill before claiming success. Capture both desktop and mobile for the primary affected route, and add one representative secondary route (product detail, cart, or category) whenever the change touches shared layout, navigation, footer, theme, product cards, product detail presentation, or cart presentation
13. When the user asks to copy, imitate, or draw inspiration from another page, screenshot, or storefront, capture the external reference first with the `capture_reference_page` MCP tool and follow the `reference-storefront-inspiration` repository skill before implementing. If the borrowed design language extends into shopping flows, also capture a representative reference subpage such as a product detail page or cart and mirror that verification on your own preview
14. For premium, editorial, brand-led, or high-impact storefront design work, follow the `store-design` repository skill. Refuse the absolute bans listed there (side-stripe borders, gradient text, pure `#000` on pure `#fff`, identical card grids, hero-metric template, decorative glassmorphism, em dashes in visible copy, category-reflex palettes)
15. Before finishing a visible UI change, be ready to name the component, asset, or text that should now be different in the storefront preview
16. Run the required `format`, `typecheck`, and `lint` validation from this workspace before claiming success, and only run a build check when workspace rules explicitly allow it
17. Do **NOT** calculate prices on the frontend — all price/tax data comes from the backend
18. **Cart is lazy** — call `refreshCart()` only in `onMounted()`, never during SSR
19. **Never cache payment/shipping methods** — always fetch fresh before displaying
20. Use **TypeScript** for all new files
21. Use `$t('key')` for all user-facing strings (i18n)
22. Keep components small and focused — one component, one responsibility
23. Use existing `form/` components (`BaseButton`, `BaseInput`, `BaseDropdown`, etc.) for forms
24. Use `<NuxtLink>` for internal navigation, never `<a>` tags
25. For any imagery the user hasn't supplied, **call the `generate_image` MCP tool first**. The tool writes the image into `public/img/generated/<uuid>.<ext>` and returns `IMAGE_PATH=/img/generated/<uuid>.<ext>`. Build the src from the runtime base URL — neither `<NuxtImg>` nor raw `<img>` auto-prepends `app.baseURL` for paths under `public/`, so a hard-coded `src="/img/generated/..."` 404s after publish under `/{tenantId}/`. Always use this pattern: `<script setup>const heroImageSrc = \`${useRuntimeConfig().app.baseURL}img/generated/<uuid>.<ext>\`</script>` and then `<NuxtImg :src="heroImageSrc" />`. `baseURL` already ends with `/`, so the relative path must NOT start with `/`. The file is part of the storefront repo and ships with the next commit. Only fall back to Unsplash when `generate_image` reports `status: 'skipped'` or `status: 'failed'`. Whichever source you use, never reuse the exact same image path twice in the workspace unless the user explicitly asks for it
26. Do not pause mid-task or ask the user to type "continue" unless you hit a real blocker that requires a decision

## Tooling & Validation

- **Package manager:** `bun` (see `bun.lock`). Never use `pnpm` or `npm`, even if a script internally still references them.
- **Do not install packages** — see Rules §2. If something seems missing, stop and ask.
- **After every change, validate before finishing:**
  - If you directly edit locale files under `i18n/`, run `bun run validate:i18n` immediately after that edit before moving on
  - `bun run format` — must be green; if it reports formatting drift, run `bun run format --fix` and then rerun `bun run format`
  - `bun run typecheck` — must be green (`vue-tsc -b --noEmit` only; do not regenerate `.nuxt` during a Studio-managed preview session)
  - `bun run lint` — Biome check; use `bun run lint:fix` only if you intend to auto-apply fixes
- In prompt-lab generated runs, follow the run prompt's validation policy when it explicitly narrows these commands for faster local iteration.
- If Nuxt prep artifacts genuinely need to be regenerated, use `bun run prepare:nuxt` only when you intentionally want to refresh the managed preview process afterward.
- **Never start a dev/build/preview server yourself.** A Nuxt dev server is already running in this workspace, managed by the Studio runner, and its preview is shown live in the Studio UI — a second server would collide on the same `.nuxt/` cache and crash both. Specifically, do **NOT** run any of the following (or equivalents via `corepack`, `npx`, `bunx`, or by invoking the Nuxt binary directly):
  - `bun run dev`, `bun run build`, `bun run generate`, `bun run preview`, `bun run generate-types`
  - `pnpm run dev` / `pnpm dev`, `npm run dev` / `npm start`, `nuxt dev`, `nuxt build`, `vite`, `vite dev`
  - Any other long-running watcher or HMR process.
  If you need to confirm a change rendered correctly, tell the user to look at the Studio preview pane — don't start your own server.
- **Available runtimes/CLIs in this workspace:** `bun`, `node`, `biome` (via `bun run lint`), `vue-tsc` (via `bun run typecheck`), `nuxt` (via `bun run prepare:nuxt` only when explicitly needed, never `dev`/`build`). Assume nothing else is available — if you need another tool, ask first.

## Reference Docs (in this workspace)

- `docs/composables-reference.md` — Detailed API for all composables with examples
- `docs/components-reference.md` — Props, events and slots for reusable Vue components (form primitives, shared utilities, layout building blocks)
- `docs/store-api-summary.json` — All Store API endpoints and schema names
- `docs/cfe-patterns.md` — Architecture patterns, common recipes, and anti-patterns

## Shopware Experience Studio Shop Connection

Shopware Experience Studio supports three shop connection modes:

- `storefront_only`: User-managed storefront access. Treat the shop as read-only.
- `api_access`: Controlled storefront plus Admin API access. Shopware write operations are allowed only when they are required for the user task.
- `demo_store`: Managed demo storefront. Treat it as read-only.

Shopware Experience Studio manages Shopware credentials outside this workspace. Do not assume Shopware credentials are available locally.

The active mode and capability flags for this workspace are exposed to the agent environment:

- `STUDIO_SHOP_CONNECTION_MODE`
- `STUDIO_SHOP_CAN_USE_STOREFRONT_API`
- `STUDIO_SHOP_CAN_USE_ADMIN_API`

Before attempting any Shopware-related action, read those environment variables and obey them. If `STUDIO_SHOP_CAN_USE_ADMIN_API` is not exactly `true`, do not attempt Shopware write operations.
