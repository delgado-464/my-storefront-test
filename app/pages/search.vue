<script setup lang="ts">
import CardsQuietGridAdapter from "~/components/storefront-studio/cards/quiet-grid/shopware-adapter.vue";
import SearchRefinedSearchAdapter from "~/components/storefront-studio/search/refined-search/shopware-adapter.vue";

const route = useRoute();
const searchTerm = computed(() => (typeof route.query.search === "string" ? route.query.search : ""));
const { getElements: products, search: searchProducts, loading } = useProductSearchListing();

async function loadProducts() {
	await searchProducts({
		search: searchTerm.value,
		limit: 24,
		order: typeof route.query.order === "string" ? route.query.order : "name-asc",
	}).catch((error) => {
		console.warn("[Shopware Experience Studio] Product search failed", error);
	});
}

await loadProducts();

watch(
	() => [route.query.search, route.query.order],
	() => {
		void loadProducts();
	},
);

const componentFields0 = {
  "eyebrow": "Search",
  "title": "Find Your Piece",
  "helper": "Search by name, material or collection",
  "placeholder": "Enter keywords…",
  "buttonLabel": "Search"
} satisfies Record<string, unknown>;
const componentFields1 = {
  "rail": "Results",
  "title": "Your Selections"
} satisfies Record<string, unknown>;
const componentData1 = {
  "kind": "products",
  "limit": 12
} satisfies Record<string, unknown>;
</script>

<template>
  <div class="storefront-studio-route storefront-studio-route--search">
    <div data-storefront-builder-component="true" data-route-id="search" data-component-index="0" data-component-type="search/refined-search" data-kind="shopware-search-form">
      <SearchRefinedSearchAdapter v-bind="componentFields0" />
    </div>


    <div v-if="loading" class="container mx-auto px-6 py-10 text-center text-sm uppercase tracking-[0.18em] text-gray-500">
      Loading
    </div>
    <div v-else-if="products.length">
    <div data-storefront-builder-component="true" data-route-id="search" data-component-index="1" data-component-type="cards/quiet-grid" data-kind="shopware-product-list">
      <CardsQuietGridAdapter v-bind="componentFields1" :products="products" :limit="products.length" :data-source="componentData1" />
    </div>

    </div>
    <div v-else class="container mx-auto px-6 py-16 text-center text-gray-500">
      No products found.
    </div>
  </div>
</template>
