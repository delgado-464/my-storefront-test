<script setup lang="ts">
import type { Ref } from "vue";
import CardsQuietGridAdapter from "~/components/storefront-studio/cards/quiet-grid/shopware-adapter.vue";
import { useCategorySearch, useEntityPageHead } from "#imports";
import type { Schemas } from "#shopware";

const props = defineProps<{
	navigationId: string;
}>();

const route = useRoute();
const { search } = useCategorySearch();
const errors = ref<string[]>([]);

const CMS_CACHE = { maxAge: 5 * 60 * 1000, staleMaxAge: 60 * 60 * 1000 };
const cacheKey = `cms:nav:${props.navigationId}:${JSON.stringify(route.query ?? {})}`;

const { data, error } = await useAsyncData(
	`cmsNavigation${props.navigationId}`,
	() =>
		swrCache(
			cacheKey,
			async () => {
				const responses = await Promise.allSettled([
					search(props.navigationId, {
						withCmsAssociations: true,
						query: {
							...route.query,
						},
					}),
				]);

				for (const response of responses) {
					if (response.status === "rejected") {
						console.error(
							"[FrontendNavigationPage.vue]",
							response.reason.message,
						);
						errors.value.push(response.reason.message);
					}
				}

				return {
					category:
						responses[0].status === "fulfilled" ? responses[0].value : null,
				};
			},
			{
				...CMS_CACHE,
				shouldCache: (r) => !!r?.category,
			},
		),
);
const categoryResponse = ref(data.value?.category);

if (!categoryResponse.value) {
	const statusMessage = error.value?.message || errors.value.join(", ");
	console.error("[FrontendNavigationPage.vue]", statusMessage);
	throw createError({
		statusCode: 500,
		message: statusMessage,
	});
}

const { category } = useCategory(categoryResponse as Ref<Schemas["Category"]>);
useEntityPageHead(category, { mainShopTitle: "Shopware Frontends Demo Store" });
const storefrontStudioListing = useListing({
	listingType: "categoryListing",
	categoryId: props.navigationId,
});
const { getElements: products, search: searchProducts } =
	storefrontStudioListing;

await searchProducts({
	limit: 24,
	order: typeof route.query.order === "string" ? route.query.order : "name-asc",
}).catch((error) => {
	console.warn("[Shopware Experience Studio] Product listing failed", error);
});
const componentFields0 = {
	rail: "All Collections",
	title: "Explore Our Limited Editions",
} satisfies Record<string, unknown>;
const componentData0 = {
	kind: "collection-products",
	collectionPaths: ["/lighting"],
	limit: 8,
} satisfies Record<string, unknown>;
</script>

<template>
  <div class="storefront-studio-route storefront-studio-route--listing">
    <div data-storefront-builder-component="true" data-route-id="listing-template" data-component-index="0" data-component-type="cards/quiet-grid" data-kind="shopware-product-list">
      <CardsQuietGridAdapter v-bind="componentFields0" :products="products" :limit="products.length" :data-source="componentData0" />
    </div>


  </div>
</template>
