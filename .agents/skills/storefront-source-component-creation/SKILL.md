---
name: storefront-source-component-creation
description: Use when adding, inserting, or structurally changing a section in a builder-managed Shopware Experience Studio storefront, especially when existing design.json component fields cannot faithfully represent the requested layout, custom markup, preformatted/ASCII text, animation, or unusual visual composition.
---

# Storefront Source Component Creation

Builder-managed storefronts are regenerated from Storefront Source. Durable section changes must live in source, not in generated Nuxt materialization files.

## Source Boundary

Do not directly edit these generated files as the durable customization path:

- `app/pages/**`
- `app/components/Frontend*.vue`
- `app/components/layout/Header.vue`
- `app/components/layout/Footer.vue`
- `app/components/layout/MiniCart.vue`
- `app/components/storefront-studio/**`
- `app/assets/css/storefront-studio-design.css`

Use Storefront Source instead:

- `.storefront-studio/design/design.json` for route composition, field values, data bindings, and placement.
- `.storefront-studio/storefront/user-components/**` for custom components or forks.
- durable assets referenced by the source.

## Decision Rule

1. If an existing component can faithfully satisfy the request, add or update that component in `design.json`.
2. If the request needs markup or behavior that existing component fields cannot express, create a custom user component and insert it through `design.json`.
3. Never degrade a clear custom request into an awkward stock-component fallback just to avoid creating a component.

Examples that usually require a custom user component:

- preformatted or ASCII art sections
- unusual repeated visual motifs
- custom animation or interaction inside a section
- bespoke card/layout geometry not present in existing components
- new visual elements that existing fields cannot render

## Expected Durable Result

A custom section should leave both:

- a new route component entry in `.storefront-studio/design/design.json`
- component source files under `.storefront-studio/storefront/user-components/<category>/<slug>/`

The user component directory should include:

- `component.vue`
- `component.css`
- `shopware-adapter.vue`
- `component.json`

After source changes, regenerate the materialized storefront through the Storefront Builder rather than hand-editing generated Nuxt files.
