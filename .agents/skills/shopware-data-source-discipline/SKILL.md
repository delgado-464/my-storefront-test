---
name: shopware-data-source-discipline
description: Use whenever the user asks to change visible storefront content such as product names, prices, descriptions, properties, variants, media, category names, navigation labels, CMS hero or banner copy, marketing text, account or address fields, cart or checkout state, payment or shipping method labels, or any other data that the storefront renders from Shopware Admin, the Store API, CMS shopping experiences, customer/session state, or the i18n locale files. Use whenever the request is about the value of the displayed content rather than how that content is presented.
---

# Shopware Data Source Discipline

Visible storefront content in this workspace is data, not template literals. It comes from:

- Shopware Admin (products, categories, properties, navigation, CMS / shopping experiences, payment/shipping methods, customer groups, languages, currencies, countries)
- the Store API surfaced via `@shopware/composables` (`useProduct`, `useCart`, `useNavigation`, `useListing`, `useUser`, `useCheckout`, `useSessionContext`, `useCustomerOrders`, …)
- CMS pages and shopping experiences rendered through `<CmsPage>`, `CmsBlock*`, `CmsElement*`
- locale files under `i18n/` for any string read with `$t(...)`

This skill keeps the agent from "fixing" content by hardcoding values into Vue templates.

## Decide First: Presentation Or Data

Treat the request as a **data** request when the user wants to change:

- product names, descriptions, prices, properties, variants, images, media
- category names, descriptions, listings
- navigation entries, labels, links
- CMS page content, hero copy, banner copy, marketing text on shopping experiences
- account, customer, address, order, cart, or checkout state
- payment or shipping method labels and configurations
- the value of a translated string (`$t(...)`)

Treat it as a **presentation** request when the user wants to change:

- layout, spacing, sizing, alignment, hierarchy, responsive behavior
- colors, typography, motion, hover/focus treatment, accessibility
- conditional rendering, slot composition, presence/absence of a section
- which composable or helper is used to derive a value already present in data

If both are present, split them: do the presentation work in code, and clearly hand off the data part to the right source.

## What To Do For Data Requests

Do not add hardcoded overrides in Vue templates to "set" a content value.

Instead:

1. Identify the real source:
   - Shopware Admin for products, categories, properties, navigation, CMS / shopping experiences, payment/shipping methods, customer groups, languages, currencies, countries
   - Store API state surfaced via `@shopware/composables`
   - locale files under `i18n/` for `$t(...)` keys
2. Tell the user clearly which source has to be changed, in which Admin surface or which file, to make the requested content change real.
3. Only edit code if the user is asking about *how* the data is rendered (formatting, fallback, hierarchy, presence/absence of a section, etc.).

## What To Do For Translation Requests

When the requested change is the value of a `$t(...)` key:

- update the real locale file under `i18n/` that the touched component actually reads from
- preserve the file's existing formatting
- run `bun run validate:i18n` immediately after that edit
- make sure the changed key is actually rendered by the touched component
- avoid raw Vue I18n special syntax in locale strings; never leave a literal `@` unless it uses valid syntax such as `\@`, `{'@'}`, `@:linked.key`, or `@.modifier:{'linked.key'}`

## Anti-Patterns

- Replacing `getProductName(product)` with a string literal to "rename a product"
- Replacing a CMS block's bound prop with a hardcoded `"…"`
- Hardcoding navigation entries in a template instead of pointing the user to the Admin navigation tree
- Inserting fake prices, stock counts, or rating values into the template
- Patching `useUser()` / `useCart()` / `useCheckout()` consumers with literal customer or order data
- Editing the wrong locale file (one not actually consumed by the rendered component)

## Output Pattern

When a request turns out to be data, finish with a short message that names:

- which source the user must change (Admin product, CMS page, navigation, locale file, …)
- which page or surface in Admin, or which file in `i18n/`
- and only mention code changes if you actually made a presentation-side adjustment in the same pass
