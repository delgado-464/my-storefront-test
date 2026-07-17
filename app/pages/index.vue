<script setup lang="ts">
import CardsPortraitSpotlightAdapter from "~/components/storefront-studio/cards/portrait-spotlight/shopware-adapter.vue";
import EditorialManifestoAdapter from "~/components/storefront-studio/editorial/manifesto/shopware-adapter.vue";
import FeaturesValuePropsAdapter from "~/components/storefront-studio/features/value-props/shopware-adapter.vue";
import HeroesFullbleedHeroAdapter from "~/components/storefront-studio/heroes/fullbleed-hero/shopware-adapter.vue";
import NewsletterOversizedSignupAdapter from "~/components/storefront-studio/newsletter/oversized-signup/shopware-adapter.vue";
import StoryOpeningLineAdapter from "~/components/storefront-studio/story/opening-line/shopware-adapter.vue";
const { getElements: products, search: searchProducts } = useProductSearchListing();

await searchProducts({
	limit: 8,
	order: "name-asc",
	}).catch((error) => {
	console.warn("[Shopware Experience Studio] Product listing failed", error);
});
const componentFields0 = {
  "image": "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1600&q=80",
  "chapter": "Studio Berlin",
  "edition": "2024",
  "coord": "Berlin",
  "eyebrow": "Studio",
  "titleA": "Crafted",
  "titleB": "Limited Editions",
  "cta": {
    "label": "Explore Collection",
    "href": "/"
  },
  "byline": "Handcrafted lighting that turns intimate spaces into timeless studios."
} satisfies Record<string, unknown>;
const componentFields1 = {
  "rail": "Our Story",
  "lineA": "Handmade",
  "lineB": "Limited",
  "lineC": "Experience",
  "points": [
    {
      "title": "Artisan Craft",
      "body": "Each piece is meticulously handcrafted in Berlin."
    },
    {
      "title": "Limited Runs",
      "body": "Only a handful of editions ensure exclusivity."
    },
    {
      "title": "Immersive Studio",
      "body": "Visit our atelier for a behind‑the‑scenes look."
    }
  ],
  "signoff": "Discover the difference."
} satisfies Record<string, unknown>;
const componentFields2 = {
  "rail": "Featured",
  "title": "New Arrivals",
  "intro": "Discover the latest limited‑edition pieces."
} satisfies Record<string, unknown>;
const componentData2 = {
  "kind": "products",
  "limit": 4
} satisfies Record<string, unknown>;
const componentFields3 = {
  "image": "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
  "stamp": "✓",
  "rail": "Why Choose Us",
  "titleA": "Artisan",
  "titleB": "Craft",
  "props": [
    {
      "title": "Hand‑Finished",
      "body": "Every detail is refined by skilled makers."
    },
    {
      "title": "Sustainable",
      "body": "Materials sourced responsibly for lasting beauty."
    },
    {
      "title": "Story‑Driven",
      "body": "Each collection tells a unique narrative."
    },
    {
      "title": "Limited Editions",
      "body": "Each piece is produced in a small run, ensuring exclusivity."
    }
  ],
  "metric": {
    "number": "12",
    "label": "Months of Craft",
    "sub": "From concept to final piece"
  }
} satisfies Record<string, unknown>;
const componentFields4 = {
  "rail": "Studio",
  "wordA": "Craft",
  "wordB": "Story",
  "wordC": "Experience",
  "wordD": "Heritage",
  "wordE": "Passion",
  "wordF": "Limited",
  "wordG": "Edition",
  "wordH": "Berlin",
  "wordI": "Artisan",
  "wordJ": "Boutique",
  "footer": "— Studio Berlin"
} satisfies Record<string, unknown>;
const componentFields5 = {
  "word": "Subscribe",
  "kicker": "Stay Updated",
  "title": "Join Our Studio",
  "body": "Get exclusive news on limited editions and upcoming workshops.",
  "placeholder": "Your email address",
  "submit": "Subscribe",
  "perks": [
    "Early access to drops",
    "Invitations to studio events",
    "Behind‑the‑scenes stories"
  ]
} satisfies Record<string, unknown>;
</script>

<template>
  <div class="storefront-studio-route storefront-studio-route--home">
    <div data-storefront-builder-component="true" data-route-id="home" data-component-index="0" data-component-type="heroes/fullbleed-hero" data-kind="static-section">
      <HeroesFullbleedHeroAdapter v-bind="componentFields0" />
    </div>
    <div data-storefront-builder-component="true" data-route-id="home" data-component-index="1" data-component-type="editorial/manifesto" data-kind="static-section">
      <EditorialManifestoAdapter v-bind="componentFields1" />
    </div>
    <div data-storefront-builder-component="true" data-route-id="home" data-component-index="2" data-component-type="cards/portrait-spotlight" data-kind="shopware-product-list">
      <CardsPortraitSpotlightAdapter v-bind="componentFields2" :products="products" :data-source="componentData2" />
    </div>
    <div data-storefront-builder-component="true" data-route-id="home" data-component-index="3" data-component-type="features/value-props" data-kind="static-section">
      <FeaturesValuePropsAdapter v-bind="componentFields3" />
    </div>
    <div data-storefront-builder-component="true" data-route-id="home" data-component-index="4" data-component-type="story/opening-line" data-kind="static-section">
      <StoryOpeningLineAdapter v-bind="componentFields4" />
    </div>
    <div data-storefront-builder-component="true" data-route-id="home" data-component-index="5" data-component-type="newsletter/oversized-signup" data-kind="static-section">
      <NewsletterOversizedSignupAdapter v-bind="componentFields5" />
    </div>

  </div>
</template>
