# Vue Components — Reference

This document catalogs the components shipped in `app/components/` that you can reuse.
All components are **auto-imported** by Nuxt — no import statements needed. Naming follows
the folder path: a file at `app/components/form/BaseButton.vue` is used as `<FormBaseButton />`.

The reference has two parts:

1. **Reusable primitives** (form, shared, layout building blocks) — documented with full props/emits/slots.
2. **Page-type components** — top-level `Frontend*Page` components used by the catch-all route.
3. **Domain inventory** — one-line descriptions of account/checkout/wishlist components.
   These are mostly single-use and not general-purpose; read the file if you need to modify them.

Before creating a new component, **check here first**. If a primitive is missing (e.g. a Toggle),
you can add it to `form/` — but reuse what exists whenever possible.

> **Provenance:** These components come from the upstream [`shopware/frontends` `vue-starter-template`](https://github.com/shopware/frontends/tree/main/templates/vue-starter-template).
> They are not hand-written for this workspace — editing them locally is fine, but a future template
> bump may introduce merge conflicts on files you changed. Prefer overriding via Vue slots and props
> over forking the file.

---

## Form Primitives (`form/`)

Use these for all form inputs. The `*Field` variants wrap the base inputs with a label and error-message
slot and should be preferred inside forms; the `Base*` variants are for custom layouts.

### FormBaseButton
**Purpose:** Button primitive with style variants and sizes.
**Props:**
- `label?: string` — button text (overridden by default slot if used)
- `variant?: 'primary' | 'secondary' | 'tertiary' | 'outline'` (default: `'primary'`)
- `size?: 'regular' | 'small'` (default: `'regular'`)
- `type?: 'button' | 'submit' | 'reset'`

**Slots:** `default` — button content

```vue
<FormBaseButton label="Save" variant="primary" type="submit" />
<FormBaseButton variant="outline"><Icon name="shopware:cart" /> Add</FormBaseButton>
```

---

### FormBaseInput
**Purpose:** Text-input primitive with icon slots. Use `FormInputField` instead when you need a label/error.
**Props:**
- `placeholder?: string`
- `type?: 'email' | 'number' | 'password' | 'tel' | 'text' | 'time' | 'url'` (default: `'text'`)
- `id?: string`
- `invalid?: boolean`
- `autocomplete?: string`

**v-model:** `string` (required)
**Emits:** `focus`
**Slots:** `leftIcon`, `rightIcon`

---

### FormBaseDropdown
**Purpose:** Native `<select>` wrapper. Use `FormDropdownField` for labeled/validated usage.
**Props:**
- `options: { label: string; value: string }[]` (required)
- `id: string` (required)
- `placeholder?: string`
- `invalid?: boolean`
- `loading?: boolean`
- `autocomplete?: string`

**v-model:** `string` (required)

---

### FormInputField
**Purpose:** `FormBaseInput` + label + error message. **Prefer this inside forms.**
**Props:**
- `label?: string`
- `placeholder?: string`
- `id?: string`
- `type?: 'text' | 'password' | 'email'` (default: `'text'`)
- `errorMessage?: MaybeRef<string>`
- `autocomplete?: string`

**v-model:** `string` (required)

```vue
<FormInputField
  v-model="email"
  label="Email"
  type="email"
  :error-message="v$.email.$errors[0]?.$message"
  autocomplete="email"
/>
```

---

### FormDropdownField
**Purpose:** `FormBaseDropdown` + label + error message. **Prefer this inside forms.**
**Props:**
- `id: string` (required)
- `options: { label: string; value: string }[]` (required)
- `label?: string`
- `placeholder?: string`
- `errorMessage?: MaybeRef<string>`
- `loading?: boolean`
- `autocomplete?: string`

**v-model:** `string` (required)

---

### FormCheckbox
**Purpose:** Labeled checkbox with optional description line.
**Props:**
- `label: string` (required)
- `description?: string`
- `disabled?: boolean` (default: `false`)

**v-model:** `boolean` (required)

---

### FormRadioButton
**Purpose:** Styled radio input. Parent manages group state.
**Props:**
- `selected: boolean` (required)

**v-model:** `string | null`

---

### FormIconButton
**Purpose:** Icon-only button with variant styles.
**Props:**
- `type?: 'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost'` (default: `'primary'`)

**Slots:** `default` — put your `<Icon />` here

```vue
<FormIconButton type="ghost" @click="close">
  <Icon name="shopware:close" />
</FormIconButton>
```

---

### FormLinkButton
**Purpose:** Unstyled button that looks like a text link. Use this when an action must be a `<button>` for accessibility but should render inline as a link.
**Props:**
- `label?: string`

**Slots:** `default`

---

### FormQuantitySelect
**Purpose:** Numeric input with `+` / `−` buttons. Used for cart line-item quantities.
**Props:**
- `size?: 'small' | 'large'` (default: `'large'`)

**v-model:** `number` (required)

---

### FormSalutationSelect
**Purpose:** Dropdown populated with salutations from the Shopware Store API (handles loading/errors automatically).
**Props:**
- `id?: string`
- `dataTestId?: string`
- `errorMessage?: MaybeRef<string>`

**v-model:** `string` (required) — salutation id

---

### FormAccountTypeSelect
**Purpose:** Dropdown for account type (`private` / `business`) with i18n labels.
**Props:**
- `id?: string`
- `dataTestId?: string`
- `errorMessage?: MaybeRef<string>`

**v-model:** `string` (required)

---

## Shared Utilities (`shared/`)

### SharedModal
**Purpose:** Centered modal dialog with backdrop, Esc-to-close, and click-outside-to-close. Pair with `useModal()`.
**Props:**
- `controller: ReturnType<typeof useModal>` (required)

**Slots:** `default` — modal content

```vue
<script setup lang="ts">
const modal = useModal();
</script>

<template>
  <FormBaseButton @click="modal.open()" label="Open" />
  <SharedModal :controller="modal">
    <h2>Hello</h2>
    <FormBaseButton @click="modal.close()" label="Close" />
  </SharedModal>
</template>
```

---

### SharedPagination
**Purpose:** Numbered page navigation with ellipsis. Prefer `SharedElementsNavigation` if you also need a page-size selector.
**Props:**
- `total: number` (required) — total pages
- `current: number` (required)

**Emits:** `changePage(page: number)`

---

### SharedSizeSelector
**Purpose:** Dropdown to choose page size. Fixed options: `1`, `15`, `30`, `45`.
**Props:**
- `value: number` (required)

**Emits:** `change(size: number)`

---

### SharedElementsNavigation
**Purpose:** Combined pagination + size selector for product listings.
**Props:**
- `pages: number` (required)
- `currentPage: number` (required)
- `showPageSizeSelector: boolean` (required)
- `pageSize?: number` (required when `showPageSizeSelector` is `true`)

**Emits:** `changePage(page: number)`, `changeSize(size: number)`

---

### SharedPrice
**Purpose:** Formatted price display. Handles locale/currency via `usePrice()`.
**Props:**
- `value: number | undefined` (required)

**Slots:** `beforePrice`, `afterPrice`

```vue
<SharedPrice :value="product.calculatedPrice.unitPrice">
  <template #beforePrice>from </template>
</SharedPrice>
```

---

### SharedCountryStateInput
**Purpose:** Linked country + state dropdowns. The state dropdown updates when the country changes.
**Props:**
- `countryIdValidation?: RegleFieldStatus`
- `stateIdValidation?: RegleFieldStatus`

**v-models:**
- `countryId: string` (required)
- `stateId: string` (required)

---

### SharedDataTextRow
**Purpose:** Minimal text row wrapper used in account data tables. Just renders the default slot with consistent spacing.
**Slots:** `default`

---

## Layout Building Blocks (`layout/`)

### LayoutMainBadge
**Purpose:** Colored status label.
**Props:**
- `label: string` (required)
- `type?: 'info' | 'success' | 'warning' | 'error'` (default: `'info'`)

---

### LayoutMainCounter
**Purpose:** Small red circular badge showing a count (used on cart/wishlist icons).
**Props:**
- `count: number` (required)

**Slots:** `default` (optional — overrides the count display)

---

### LayoutNotification
**Purpose:** Single toast notification. Normally used via `LayoutNotifications`, not directly.
**Props:**
- `notification: Notification` (required, from `@shopware/composables`)

**Emits:** `click:close(id: number)`

---

### LayoutNotifications
**Purpose:** Toast container. Mount once in a layout; notifications are driven by `useNotifications()`.
**Props:** —

```vue
<!-- in layouts/default.vue -->
<LayoutNotifications />
```

---

### LayoutHeader
**Purpose:** Full site header (logo, navigation, search, account, cart, mobile menu toggle). Drop into a layout.
**Props:** —
**Uses:** `useCart`, `useWishlist`, `useUser`, `useNavigation`, `useSideMenuModal`

---

### LayoutFooter
**Purpose:** Site footer with logo and footer-navigation links.
**Props:** —
**Uses:** `useNavigation("footer-navigation")`

---

### LayoutSidebar
**Purpose:** Slide-in sidebar overlay (used for mobile menu, mini-cart, etc.). Pair with `useModal()`.
**Props:**
- `controller: ReturnType<typeof useModal>` (required)
- `side?: 'left' | 'right'` (default: `'right'`)

**Slots:** `default`

---

### LayoutSideMenu
**Purpose:** Pre-built mobile navigation menu rendered inside a `LayoutSidebar`. Already wired to the global side-menu modal.
**Props:** —

---

### LayoutMiniCart
**Purpose:** Dropdown cart preview (items + subtotal + checkout link). Already wired to `useCart()`.
**Props:** —
**Emits:** `closeMiniCart`

---

## Page-Type Components

These resolve the catch-all route `[...all].vue`. You normally don't render them directly; the catch-all
picks the right one based on `resolvePath()`. You may override them by replacing the file.

### FrontendNavigationPage
**Purpose:** Category / product-listing page. Renders the category hero, breadcrumbs, and the product grid sourced directly from the Store API.
**Props:** `navigationId: string` (required)

### FrontendDetailPage
**Purpose:** Product detail page. Renders product gallery, description, configurator, breadcrumbs, and JSON-LD SEO data.
**Props:** `navigationId: string` (required) — the product id

### FrontendLandingPage
**Purpose:** Landing page rendered from the Store API landing entity (hero, intro, featured categories) using `customFields` for editorial copy.
**Props:** `navigationId: string` (required)

### FrontendAccountCustomerGroupRegistrationPage
**Purpose:** Registration form for Shopware customer groups.
**Props:** `navigationId: string` (required) — customer group id

---

## Domain Inventory

These are single-use components wired for specific pages. They exist as reference implementations you can
read or extend, but are usually not reusable outside their domain. **Read the file before modifying.**

### Account (`account/`)
- `LoginForm` — login form used on account pages (there is also a root `LoginForm.vue`; prefer the `account/` variant)
- `RegistrationForm` — customer registration form
- `NewsletterSection` — newsletter opt-in block on account overview
- `PageHeader` / `SectionHeader` — typography for account pages
- `ActionLink` — styled navigation link with icon
- `menu/list` + `menu/element` — account sidebar menu
- `address/Tile` / `Form` / `DataSection` / `EditButton` / `DeleteButton` — address CRUD
- `personal/DataSection` / `DataForm` / `LoginData` — personal data / password change
- `order/Details` / `Summary` / `Status` / `Product` / `Line` / `LineData` — order history listing
- `order/LineItem*` — per-line-item-type renderers (`Product`, `Credit`, `Custom`, `Promotion`)
- `order/Downloads` — digital product download list
- `order/detail/View` — full order detail page composition
- `order/detail/Addresses` / `LineItems` / `PriceSummary` / `ShippingMethodInfo` / `PaymentMethodCard` — order detail sub-sections
- `order/detail/ChangePaymentModal` — modal to switch payment method on an existing order

### Checkout (`checkout/`)
- `StepHeader` — numbered step header on the checkout page
- `CustomerAddress` / `CustomerAddressChosen` — address selection and confirmation blocks
- `CustomerBaseInfo` — customer summary in the checkout sidebar
- `ShippingMethods` / `PaymentMethods` — method-picker radios
- `SummaryBox` — cart summary with totals (sticky in checkout)
- `ProductTile` — line-item tile in the checkout summary

### Wishlist (`wishlist/`)
- `ProductTile` — wishlist product card
- `ProductTileSkeleton` — loading skeleton

### Product (`product/`)
- `WishlistIcon` — add/remove-to-wishlist toggle button

### Search (`search/`)
- `Suggest` — search autocomplete dropdown (used inside `LayoutHeader`)

### Layout sub-components (`layout/…`)
- `layout/breadcrumbs/index` + `Element` + `Divider` — breadcrumb rendering
- `layout/AccountMenu` — account dropdown in the header
- `layout/MetaNavigation` — top meta navigation row
- `layout/header/Search` / `SearchIcon` / `CartIcon` / `WishlistIcon` / `MyAccountIcon` / `MobileMenuIcon` — header action icons
- `layout/header/TopNavigation` + `TopNavigationSubcategories` — desktop main navigation with mega-menu
- `layout/footer/NewsletterBox` — footer newsletter block

---

## Conventions

- **Always use existing `form/` primitives** for form inputs (`FormInputField`, `FormDropdownField`,
  `FormBaseButton`, etc.). Do not introduce a new styled button/input without checking here first.
- **Compose `Frontend*Page` components** by overriding the file in `app/components/` — do not duplicate their logic.
- **Styling**: UnoCSS utility classes (see `AGENTS.md`).
- **Icons**: `<Icon name="shopware:..." />` — see `app/assets/icons/` for the available set.
- **Internal links**: `<NuxtLink>`, never `<a>`.
