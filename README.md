# Vue Starter Template

A Nuxt storefront foundation with all Shopware Frontends packages pre-configured and a
full set of pre-built components (account, checkout, layout, forms, shared utilities).
Based on the upstream [`shopware/frontends` `vue-starter-template`](https://github.com/shopware/frontends/tree/main/templates/vue-starter-template).

**[Live Demo →](https://frontends-starter-template.vercel.app/)**

## What's Included

This template is **not** a blank slate — it ships with a working storefront:

- **Pages**: product detail, category/navigation listing, landing pages, full checkout flow, account area, search, wishlist
- **Components** (~80, see [`docs/components-reference.md`](docs/components-reference.md)):
  - `form/` — reusable input primitives (`FormBaseButton`, `FormInputField`, `FormDropdownField`, …)
  - `shared/` — `SharedModal`, `SharedPagination`, `SharedPrice`, …
  - `layout/` — `LayoutHeader`, `LayoutFooter`, `LayoutMiniCart`, `LayoutSideMenu`, `LayoutNotifications`, …
  - `account/`, `checkout/`, `wishlist/`, `search/`, `product/` — domain implementations
- **Shopware composables** pre-wired via `@shopware/composables` (see [`docs/composables-reference.md`](docs/composables-reference.md))
- **Styling**: UnoCSS with Tailwind-compatible utilities

Use the existing components and composables instead of rebuilding storefront
primitives from scratch.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Styling and Shopping Experiences integration

This tempalte uses [UnoCSS](https://unocss.dev/) for styling, which is a utility-first CSS framework. It is configured to use the [Tailwind CSS](https://tailwindcss.com/) classes.

## Looking For Styling Inspiration?

Shopware also publishes [`vue-starter-template-extended`](https://github.com/shopware/frontends/tree/main/templates/vue-starter-template-extended)
([Live Demo](https://frontends-extended-starter-template.vercel.app/)) — a concrete themed
storefront ("Lumora – Modern Home Scents") that extends this template as a Nuxt layer.

It's **not included** in this workspace by design: it ships a specific brand (colors,
typography, copy, product imagery for a home-fragrance shop), which is the wrong default
when the goal is to build an arbitrary storefront. Treat it as a reference for how
component overrides and UnoCSS theming fit together, not as a library
to install.
