---
name: inline-edit-target
description: Use whenever the prompt contains a "Selected storefront target context for this run" data block or a "Structured selection context JSON" payload. This means the user clicked a specific element in the Studio preview (a section, card, button, image, text group, CMS block, navigation entry, product tile, etc.) and wants a focused change to that element.
---

# Inline Edit Target

The user clicked a specific storefront element in the Studio preview and wants a focused change. The structured `selectionContext` JSON in the prompt identifies the target.

When this skill is active, treat the structured selection context as authoritative for words like "this", "here", "it", "the section", "the button", "the image", "the headline".

## Inputs You Always Get

The prompt includes:

- a short summary block with `Label`, `Target type`, `Preview URL`, `Page type`, `Page pathname`, `Viewport`, `DOM path`, `Bounding rect`, and optional fields such as `Page entity name`, `Page entity id`, `Breadcrumbs`, `Page title`, `Visible text`, `Accessible label`, `Link target`, `Media source`, `Selector hint`, `Vue component`, `Vue source`.
- a `Structured selection context JSON` payload with the same data in machine-readable form.

`component.file` (when present) is the most reliable pointer to the Vue source that renders the target.

## Where The Change Belongs

1. Open `component.file` first. That is the renderer for the selected target.
2. If `component.file` is missing, use `cssSelector`, `domPath`, and `pageContext.pageType` to locate the right Vue file under `app/components/`, `app/pages/`, or `app/layouts/`.
3. Confirm the change actually affects the rendered region described by `boundingRect` and `Label` before editing.

## What To Change

Prefer:

- component styling, spacing, sizing, alignment, hierarchy
- responsive behavior and breakpoints
- accessibility (focus state, aria, keyboard, contrast)
- rendering structure, conditional rendering, slot composition
- reusable presentation logic on the selected component

Preserve:

- existing `@shopware/composables` bindings such as `useProduct`, `useCart`, `useNavigation`, `useListing`, `useUser`, `useCheckout`
- CMS data inputs such as `<CmsPage>`, `CmsBlock*`, `CmsElement*`
- translation keys read via `$t(...)` and the locale files they resolve to
- helper-driven values such as `getProductName(product)`, `getMainImageUrl(...)`, `getCategoryUrl(...)`

## What Not To Do

- Do not replace dynamic data with a hardcoded string, image URL, link, or price to satisfy a UI request.
- Do not silently drop an existing data binding to make a presentation change easier.
- Do not edit a different renderer than the selected component when the page type and component name disagree.
- Do not rewrite unrelated sections of the file just because they sit nearby.

## When The Request Is Actually About Content Data

If the user is asking to change *what is shown* (for example a product name, price, description, navigation label, category name, CMS hero copy, banner copy, account/cart/checkout state), this is not a presentation change.

In that case do not patch a Vue template with hardcoded values. Hand the request off to `shopware-data-source-discipline`: identify the real source (Shopware Admin, Store API, CMS page, locale file) and tell the user where the change has to be made.

## Working Pattern

1. Read the structured selection context JSON.
2. Open `component.file` (and any directly involved child components).
3. Identify what is hardcoded markup vs. what comes from a composable, prop, helper, CMS block, or translation key.
4. Make a minimal, targeted edit on the selected component.
5. Validate per workspace `AGENTS.md` rules (`bun run format`, `bun run typecheck`, `bun run lint`; plus `bun run validate:i18n` if you edited locale files).
6. End with a one-line summary that names the file you touched and what should now look different in the storefront preview.
