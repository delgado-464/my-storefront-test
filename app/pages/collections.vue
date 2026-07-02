<script setup lang="ts">
import CardsQuietGridAdapter from "~/components/storefront-studio/cards/quiet-grid/shopware-adapter.vue";
const storefrontStudioProductDataSource: {
	kind: string;
	collectionIds?: string[];
	collectionPaths?: string[];
	limit?: number;
} = {
	kind: "collection-products",
	collectionPaths: ["/lighting"],
	limit: 8,
};

const storefrontStudioCollectionId = await (async () => {
	const explicitId = storefrontStudioProductDataSource.collectionIds?.[0];
	if (explicitId) return explicitId;
	const path = storefrontStudioProductDataSource.collectionPaths?.[0];
	if (!path) return null;
	const { resolvePath } = useNavigationSearch();
	const resolved = await resolvePath(path).catch(() => null);
	return resolved?.routeName === "frontend.navigation.page"
		? resolved.foreignKey ?? null
		: null;
})();

const storefrontStudioListing = storefrontStudioCollectionId
	? useListing({
			listingType: "categoryListing",
			categoryId: storefrontStudioCollectionId,
		})
	: null;
const storefrontStudioFallbackListing = useProductSearchListing();

const products = computed(() => {
	const collectionProducts = storefrontStudioListing?.getElements.value ?? [];
	if (collectionProducts.length > 0) return collectionProducts;
	return storefrontStudioFallbackListing.getElements.value ?? [];
});

if (storefrontStudioListing) {
	await storefrontStudioListing
		.search({
			limit: storefrontStudioProductDataSource.limit ?? 8,
			order: "name-asc",
		})
		.catch((error) => {
			console.warn(
				"[Shopware Experience Studio] Product listing failed",
				error,
			);
		});
}

if (!storefrontStudioListing || products.value.length === 0) {
	await storefrontStudioFallbackListing
		.search({
			limit: storefrontStudioProductDataSource.limit ?? 8,
			order: "name-asc",
		})
		.catch((error) => {
			console.warn(
				"[Shopware Experience Studio] Product fallback listing failed",
				error,
			);
		});
}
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
      <CardsQuietGridAdapter v-bind="componentFields0" :products="products" :data-source="componentData0" />
    </div>

  </div>
</template>
