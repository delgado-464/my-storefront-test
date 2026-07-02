---
name: change-color-theme
description: Use when the user wants this storefront theme recolored, for example by saying they want the theme to be red, blue, warmer, darker, softer, more premium, or otherwise visually shifted to a new palette.
displayCommandDetail: Changing color theme
displayLiveActivityLabel: Adjusting your color scheme
---

# Change Color Theme

Use this skill when the user describes a target theme such as:

- "Ich will ein rotes Farbschema"
- "Mach das Theme dunkler und edler"
- "Ich will ein warmes Beige mit tiefem Braun"
- "Mach das Ganze frischer und blauer"

The job is to translate that visual direction into a coherent token update, not to scatter one-off color overrides through components.

## Goal

Update the storefront theme centrally so the whole UI reflects the requested palette while keeping the existing semantic token system intact.

## Primary Files

Inspect and usually update these files first:

1. `uno.config.ts`
2. `app/app.config.ts`
3. `public/logo.svg`

Then search for leftovers with `rg`.

## Workflow

1. Read the user request and infer the palette direction.
2. Decide on a consistent palette:
   - primary brand color
   - primary hover/pressed
   - secondary/accent surface
   - soft background/surface variants
   - readable on-color text values
   - focus/outline color aligned with the palette
3. Update values in `uno.config.ts` only by changing token values, not token names.
4. Keep these tokens aligned as a set:
   - `brand-primary`
   - `brand-primary-hover`
   - `brand-primary-pressed`
   - `brand-on-primary`
   - `brand-secondary`
   - `brand-secondary-hover`
   - `brand-secondary-pressed`
   - `brand-on-secondary`
   - `surface-surface-primary`
   - `surface-on-surface-primary`
   - `surface-surface-variant`
   - `surface-surface-container-low`
   - `surface-surface-container`
   - `surface-surface-container-high`
   - `surface-surface-container-highest`
   - `outline-outline-primary`
   - `outline-outline-focus`
   - `other-sale`
5. Update `app/app.config.ts` so placeholder/media fallback colors match the new primary.
6. If `public/logo.svg` contains a hardcoded brand fill, change it to the new primary.
7. Search the repo for leftover hardcoded old brand hex values and remove them if they belong to the theme migration.
8. Validate with:
   - `bun run typecheck`
   - `bun run lint`
9. If validation fails because of unrelated generated files or upstream package issues, say that clearly and separate it from your theme change.

## Rules

- Do not rename semantic tokens.
- Do not hardcode random new colors into components when token updates are sufficient.
- Prefer one coherent palette over many unrelated shades.
- Preserve contrast for text on primary and secondary surfaces.
- Do not install packages.
- Do not modify `nuxt.config.ts` module configuration.
- Keep all user-facing strings on `$t(...)`; theme changes normally do not require translation edits.

## Interpreting User Requests

Map vague style requests into palette behavior:

- "more premium" -> deeper primary, softer low-saturation surfaces, stronger contrast
- "warmer" -> shift surfaces and secondary colors away from blue/purple toward red/orange/brown
- "cleaner" -> reduce saturation in secondary/surface tones, keep primary strong
- "bold" -> stronger primary and hover states, clearer contrast between primary and neutral surfaces
- "soft" -> lighter secondary and container tones, lower harsh contrast while keeping accessibility

If the user gives only one target color, infer the rest of the palette around it.

## Prompt Pattern

When triggered from a user request like "ich will das theme so und so haben", follow this structure internally:

```text
Interpret the requested visual direction, derive a coherent brand palette, update the global theme tokens in `uno.config.ts`, sync `app/app.config.ts` and any hardcoded logo fill in `public/logo.svg`, then search for leftover old theme hex values. Validate with `bun run typecheck` and `bun run lint`, and report unrelated pre-existing validation failures separately.
```

## Example Trigger

User:

```text
Ich will das Theme in Weinrot und Sand, etwas hochwertiger und wärmer.
```

Expected behavior:

- choose a wine-red `brand-primary`
- derive darker hover/pressed red
- choose sand/beige secondary and container colors
- keep dark readable text for light surfaces
- update the central tokens and related brand assets
