<script setup lang="ts">
import EditorialManifestoAdapter from "~/components/storefront-studio/editorial/manifesto/shopware-adapter.vue";
import NewsletterOversizedSignupAdapter from "~/components/storefront-studio/newsletter/oversized-signup/shopware-adapter.vue";
import StoryAuthorBioAdapter from "~/components/storefront-studio/story/author-bio/shopware-adapter.vue";
import StoryOpeningLineAdapter from "~/components/storefront-studio/story/opening-line/shopware-adapter.vue";
import { useEntityPageHead, useLandingSearch } from "#imports";
import type { Schemas } from "#shopware";

const props = defineProps<{
	navigationId: string;
}>();

const { search } = useLandingSearch();

const { data: landingResponse, error } = await useAsyncData(
	`cmsLanding${props.navigationId}`,
	async () => {
		const landingPage = await search(props.navigationId, {
			withCmsAssociations: true,
		});
		return landingPage;
	},
);

if (!landingResponse?.value) {
	console.error("[FrontendLandingPage.vue]", error.value?.message);
	throw createError({
		statusCode: 500,
		message: error.value?.message,
	});
}

const landingPage = landingResponse as Ref<Schemas["LandingPage"]>;
useEntityPageHead(landingPage, { mainShopTitle: "Shopware Frontends Demo Store" });

const componentFields0 = {
  "rail": "Our Philosophy",
  "lineA": "Craft",
  "lineB": "Story",
  "lineC": "Experience",
  "points": [
    {
      "title": "Heritage",
      "body": "Rooted in Berlin’s artisanal traditions since 2015."
    },
    {
      "title": "Craftsmanship",
      "body": "Every piece is hand‑assembled by a small team of makers."
    },
    {
      "title": "Exclusivity",
      "body": "Limited runs ensure each item feels personal."
    }
  ],
  "signoff": "Join us in the studio."
} satisfies Record<string, unknown>;
const componentFields1 = {
  "portrait": "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1600&q=80",
  "caption": "Founder & Artisan",
  "rail": "Meet the Maker",
  "name": "Lena Fischer",
  "role": "Founder",
  "bio": "Lena grew up sketching in Berlin’s cobblestone streets, turning a lifelong love of metalwork into Studio Berlin’s signature limited‑edition pieces.",
  "lives": "Berlin, Germany",
  "trained": "Apprentice at Bauhaus Metalworks",
  "current": "Head Designer",
  "contact": "contact@studioberlin.com"
} satisfies Record<string, unknown>;
const componentFields2 = {
  "rail": "Studio Berlin",
  "wordA": "Artisan",
  "wordB": "Heritage",
  "wordC": "Craft",
  "wordD": "Limited",
  "wordE": "Edition",
  "wordF": "Berlin",
  "wordG": "Studio",
  "wordH": "Story",
  "wordI": "Boutique",
  "wordJ": "Experience",
  "footer": "— Since 2015"
} satisfies Record<string, unknown>;
const componentFields3 = {
  "word": "Subscribe",
  "kicker": "Stay Informed",
  "title": "Get the Latest News",
  "body": "Be first to know about new drops and studio events.",
  "placeholder": "Your email address",
  "submit": "Subscribe",
  "perks": [
    "Exclusive previews",
    "Invitations to workshops",
    "Behind‑the‑scenes stories"
  ]
} satisfies Record<string, unknown>;
</script>

<template>
  <div class="storefront-studio-route storefront-studio-route--landing">
    <div data-storefront-builder-component="true" data-route-id="about" data-component-index="0" data-component-type="editorial/manifesto" data-kind="static-section">
      <EditorialManifestoAdapter v-bind="componentFields0" />
    </div>
    <div data-storefront-builder-component="true" data-route-id="about" data-component-index="1" data-component-type="story/author-bio" data-kind="static-section">
      <StoryAuthorBioAdapter v-bind="componentFields1" />
    </div>
    <div data-storefront-builder-component="true" data-route-id="about" data-component-index="2" data-component-type="story/opening-line" data-kind="static-section">
      <StoryOpeningLineAdapter v-bind="componentFields2" />
    </div>
    <div data-storefront-builder-component="true" data-route-id="about" data-component-index="3" data-component-type="newsletter/oversized-signup" data-kind="static-section">
      <NewsletterOversizedSignupAdapter v-bind="componentFields3" />
    </div>


  </div>
</template>
