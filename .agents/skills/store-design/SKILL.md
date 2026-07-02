---
name: store-design
description: Use when the user wants this Shopware storefront to feel more premium, immersive, editorial, high-end, brand-led, fashion-forward, emotionally engaging, or visually impressive, especially for homepage, landing page, or overall storefront redesign work.
---

# Store Design

Use this skill when the storefront should feel more premium, more editorial, more immersive, or more clearly branded than the default template.

This is a binding execution spec for high-impact storefront design work in this workspace.

## Execution Standard

When this skill is active:

- Execute the redesign end-to-end in one run whenever reasonably possible.
- Do not silently downgrade the brief to a safer or more generic ecommerce result unless the codebase or CMS data makes that necessary.
- Do not stop in a half-finished state that leaves visible UI, copy, motion, i18n, or preview stability work obviously incomplete.
- Treat missing translations, unresolved i18n keys, preview-breaking runtime errors, context-dependent CMS misuse, and unfinished premium polish as incomplete work.
- If the brief is ambiguous, choose the strongest safe premium interpretation rather than the weakest acceptable one.
- Before finishing, capture fresh preview screenshots through the `preview-design-verification` skill. A `store-design` task is not complete until the preview passes that review rubric.

## Output Standard

Unless the user explicitly asks for a lighter treatment, the resulting storefront must satisfy all of the following:

- The homepage reads as a premium editorial page, not a generic storefront shell with a hero plus product grid.
- The landing experience includes a large art-directed hero and several clearly differentiated sections with deliberate pacing and hierarchy.
- Motion feels intentional and premium, with parallax or a comparably rich depth effect where technically reasonable.
- Typography, spacing, color, and image treatment feel curated and brand-specific rather than default SaaS or default ecommerce.
- Product presentation remains shoppable and conversion-aware even when the page is highly art-directed.
- Mobile preserves the same brand character rather than collapsing into a generic stacked fallback.
- The first preview impression is clearly stronger than a standard starter template.

If the implementation still resembles a standard template with cosmetic styling changes, it is not finished.

## Creative Direction

Default direction:

- Build a premium brand-led storefront with an editorial homepage and polished commerce experience.
- Prioritize emotional impact, memorable hierarchy, and clear shopping pathways.
- Treat layout, typography, spacing, color, and motion as one coordinated system.
- Bias toward cinematic but usable composition: strong hero, deliberate contrast, and clear section rhythm.
- Use a small number of strong ideas executed cleanly rather than many weak visual effects.

Useful defaults:

- Large art-directed hero area
- Strong type hierarchy
- Layered cards or imagery where appropriate
- Subtle texture, gradients, and shadow depth used with restraint
- Product presentation that mixes storytelling and commerce instead of only uniform grids

## Color Direction Selection

Choose a color direction intentionally based on the brand, product type, audience, and requested mood.

Do not default to warm, dark, earthy palettes unless the brief clearly supports that direction.

Pick one primary palette family and keep the system coherent across background, text, accents, cards, borders, buttons, and calls to action.

Premium does not automatically mean dark, beige, brown, cinematic, or heavy. A premium storefront can also be bright, crisp, calm, playful, technical, or highly minimal.

### Neutrals

- Never use pure `#000` or pure `#fff` as the dominant background or text color. Tint neutrals toward the chosen brand hue so white surfaces and near-black text carry a trace of the palette.
- Keep saturated chroma away from the lightness extremes — at very light or very dark lightness values, high chroma reads as garish.

### Category-reflex guard

If someone could guess the palette from the product category alone, the choice is a training-data reflex, not a decision. Examples to refuse:

- Dark blue and neon accents for anything "tech".
- Teal and white for anything "health" or "wellness".
- Navy and gold for anything "finance".
- Neon on black for anything "crypto" or "gaming".
- Warm beige and brown for any brand that mentions "craft" or "heritage".

Before locking a palette, state the intended mood in one sentence of physical scene — who uses this, where, under what ambient light. If the sentence would not surprise a reader who knew only the category, keep revising it until it does.

### Palette Families

#### Soft Editorial

- Core tones: ivory, espresso, sand, parchment, muted gold
- Use for: heritage, crafted, tactile, warm, moody, luxurious brands

#### Bright Modern

- Core tones: chalk, stone, graphite, cloud grey, soft blue-grey
- Use for: contemporary retail, premium generalist brands, clean ecommerce

#### Fresh Lifestyle

- Core tones: warm white, sage, clay, moss, soft peach
- Use for: home, wellness, living, organic, calm lifestyle brands

#### Technical Precision

- Core tones: off-white, slate, steel, black, sharp electric accent
- Use for: gaming, electronics, performance, tools, engineered product categories

#### Playful Premium

- Core tones: cream, ink, terracotta, dusty rose, muted citrus
- Use for: expressive fashion, beauty, youth-premium, characterful brands

#### Minimal Monochrome

- Core tones: white, fog, graphite, black
- Use for: luxury-minimal, architecture-led, gallery-like, high-clarity premium brands

### Palette Selection Rules

- If the brief does not specify a mood, prefer `Bright Modern` or `Minimal Monochrome` before `Soft Editorial`.
- Use `Soft Editorial` only when the brand clearly calls for warmth, tactility, heritage, or a moodier premium feel.
- For gaming, tech, or performance categories, prefer `Technical Precision`.
- For furniture, home, or lifestyle brands, prefer `Fresh Lifestyle` or `Bright Modern`.
- For expressive fashion, beauty, or trend-led brands, prefer `Playful Premium` or `Soft Editorial` depending on tone.
- When in doubt, choose the lighter premium option instead of the moodier one.

## Motion And Interaction

- Use motion intentionally, not decoratively.
- Good defaults: reveal animations, scroll-based section entrances, premium hover states, layered depth, and restrained parallax.
- Motion must support hierarchy, not distract from it.
- Maintain readability, responsiveness, and performance.

Do not:

- add motion without hierarchy, purpose, or restraint
- replace the requested editorial treatment with a flat static landing page unless technically forced
- rely on one flat background color and default fonts

## Suggested Page Structure

Use this as a guide, not a rigid template:

1. Hero
   - bold statement, layered media, primary CTA
2. Featured products or collection
   - strong product presentation with clear browsing cues
3. Brand or editorial story
   - point of view, trust, quality, craft, or differentiators
4. Category or collection highlights
   - each block should feel distinct, not repetitive
5. Social proof, trust, community, or signup
   - credible supporting signal with polished presentation
6. Footer
   - clean, premium, and easy to navigate

## User-Facing Copy Rules

Visible storefront copy must read like real brand, campaign, category, or value-proposition copy.

Do not write self-referential or design-commentary text about:

- the homepage itself
- the layout, modules, pacing, rhythm, hierarchy, or editorial treatment
- the visual system, composition, storytelling structure, or brand exercise
- how the storefront was designed, arranged, or concepted

Do not write copy that sounds like a design critique, creative review, agency presentation, case-study caption, or internal design rationale.

Visible copy should instead express:

- what the brand stands for
- what the products help the customer do, feel, or achieve
- why the offer is different
- what value, quality, or point of view the shop represents
- what a collection, category, or assortment means for the customer

Bad:

- "A homepage that creates rhythm instead of repeating modules."
- "A store shaped like a brand world, not a shelf."
- "Commerce with the restraint of a premium magazine spread."

Good:

- "Fashion is more than clothing. It is a way to express who you are."
- "Affordable furniture for everyone."
- "We never compromise on performance. Built for gamers who expect the best."

## Working Rules

1. Start from the existing theme and replace generic template feeling with stronger art direction.
2. Keep shopping pathways obvious even when the page feels editorial.
3. Preserve accessibility, readability, and responsive quality.
4. Favor explicit overrides, guards, or alternative compositions over relying on Shopware CMS components to fail safely.
5. Check whether CMS blocks or elements depend on context such as listing, navigation, search, or checkout before reusing them.
6. Treat visible raw translation keys as production-blocking defects.
7. If new visible copy is introduced, update the real locale files in the same pass.
8. Keep refining if the first pass is merely competent rather than memorable.

## Primary Files

For this kind of work, inspect and usually update these first:

1. `app/pages/index.vue`
2. `app/components/layout/*`
3. `app/components/Frontend*.vue`
4. `uno.config.ts`
5. `app/app.config.ts`
6. relevant i18n files if copy changes are visible

## Completion Checklist

Before finishing a `store-design` task, verify all of the following:

- The page reads as editorial, premium, and deliberately art-directed.
- The motion treatment includes parallax or a comparably rich depth effect where the brief calls for it.
- The storefront no longer looks like a generic ecommerce template with superficial styling changes.
- No raw i18n key is visible anywhere in the affected preview.
- Newly introduced copy exists in the actual locale files used by the rendered components.
- There are no stale translation key references left by renamed or restructured sections.
- The affected CMS page has no remaining missing block or element implementations required for the rendered UI.
- There are no remaining preview-breaking or SSR-breaking CMS usages where a component expects undefined context such as `listing` or navigation data.
- The affected preview path renders without runner-breaking or storefront runtime errors.

## Anti-Patterns

- Generic Shopify-like grid-first homepage
- Premium styling applied only as colors and fonts, without layout or hierarchy change
- Heavy, moody palettes chosen by default when the brief does not support them
- Visual experimentation that harms readability or navigation clarity
- One-off visual decisions without a reusable system
- Leaving untranslated keys, broken preview paths, or obvious polish gaps for the user to request later

## Absolute Bans

These patterns almost always read as AI-generated or as lazy templating. If you are about to write one, rework the element with a different structure.

- **Side-stripe borders.** `border-left` or `border-right` greater than 1px as a colored accent on cards, list items, callouts, or alerts. Use full borders, soft background tints, leading numbers or icons, or nothing at all.
- **Gradient text.** Headings or numbers rendered with `background-clip: text` over a gradient fill. Use a single solid color and emphasize with weight or scale.
- **Pure black on pure white.** Tint the dominant text and background colors toward the brand hue.
- **Identical card grids.** Rows of equal-sized cards with icon + heading + short description, repeated down the page. Vary scale, image ratio, or layout rhythm so sections earn their space.
- **Hero-metric template.** Big number, small label, pastel gradient, repeated three times across a section. SaaS cliché.
- **Decorative glassmorphism.** Blurred translucent panels applied without a physical reason for them to be glass. Rare and intentional, or nothing.
- **Modal-as-first-thought.** Reach for inline, drawer, or progressive disclosure before a modal.
- **Em dashes in visible copy.** Use commas, colons, semicolons, periods, or parentheses. Also not `--`.
- **Copy that describes the redesign.** See the User-Facing Copy Rules.

## The AI-Slop Test

If someone could look at the preview and say "an AI made this" without doubt, the implementation has failed regardless of whether it compiled. Fail the task and rework when any of the following holds:

- The layout is a sequence of identical-looking card grids.
- The palette could have been guessed from the product category alone.
- The headings use gradient text or any banned pattern above.
- The mobile view is a stacked default instead of a re-composed version of the same brand.
- The visible copy sounds like a design critique rather than a brand voice.
