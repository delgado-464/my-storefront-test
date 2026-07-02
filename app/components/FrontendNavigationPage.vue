<script setup lang="ts">
import { getCategoryImageUrl, getTranslatedProperty } from "@shopware/helpers";
import type { Ref } from "vue";
import { useCategorySearch, useEntityPageHead } from "#imports";
import type { operations, Schemas } from "#shopware";

const props = defineProps<{
	navigationId: string;
}>();

const { search } = useCategorySearch();
const route = useRoute();
const router = useRouter();
const { apiClient } = useShopwareContext();
const errors = ref<string[]>([]);

// Same rationale as in layouts/default.vue: cache category + listing responses
// per navigationId (+ query) to survive upstream rate limiters under parallel
// SSR renders.
const PAGE_CACHE = { maxAge: 5 * 60 * 1000, staleMaxAge: 60 * 60 * 1000 };

function normalizeQueryNumber(value: unknown, fallback: number) {
	const normalized = Number(Array.isArray(value) ? value[0] : value);
	return Number.isInteger(normalized) && normalized > 0 ? normalized : fallback;
}

const selectedPageSize = computed(() =>
	normalizeQueryNumber(route.query.limit, 15),
);
const selectedSortingOrder = computed(() =>
	typeof route.query.order === "string"
		? route.query.order
		: getCurrentSortingOrder.value || sortingOptions.value[0]?.value || "",
);
const categoryRouteKey = computed(
	() => `${props.navigationId}:${JSON.stringify(route.query ?? {})}`,
);

function buildListingCriteria(): operations["readProductListing post /product-listing/{categoryId}"]["body"] {
	const criteria: operations["readProductListing post /product-listing/{categoryId}"]["body"] =
		{
			limit: selectedPageSize.value,
			page: normalizeQueryNumber(route.query.p, 1),
		};

	if (typeof route.query.order === "string") {
		criteria.order = route.query.order;
	}

	return criteria;
}

const { data, error } = await useAsyncData(
	() => `navigationPage:${categoryRouteKey.value}`,
	() =>
		swrCache(
			`navigation:${categoryRouteKey.value}`,
			async () => {
				errors.value = [];
				const responses = await Promise.allSettled([
					search(props.navigationId),
					apiClient.invoke(
						"readProductListing post /product-listing/{categoryId}",
						{
							headers: {
								"sw-include-seo-urls": true,
							},
							pathParams: {
								categoryId: props.navigationId,
							},
							body: buildListingCriteria(),
						},
					),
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
					listing:
						responses[1].status === "fulfilled"
							? responses[1].value.data
							: null,
				};
			},
			{
				...PAGE_CACHE,
				// Never cache a page without a category — usually means the upstream
				// request failed (429, network, etc.); retry on the next request.
				shouldCache: (r) => !!r?.category && !!r?.listing,
			},
		),
	{
		watch: [categoryRouteKey],
	},
);
const categoryResponse = computed(() => data.value?.category);

if (!categoryResponse.value) {
	const statusMessage = error.value?.message || errors.value.join(", ");
	console.error("[FrontendNavigationPage.vue]", statusMessage);
	throw createError({
		statusCode: 500,
		message: statusMessage,
	});
}

const { category } = useCategory(categoryResponse as Ref<Schemas["Category"]>);
const {
	getCurrentPage,
	getCurrentSortingOrder,
	getElements,
	getSortingOrders,
	setInitialListing,
	getTotal,
	getTotalPagesCount,
	loading,
} = useListing({
	listingType: "categoryListing",
	categoryId: props.navigationId,
	initialListing: data.value?.listing ?? null,
});
useEntityPageHead(category, { mainShopTitle: "Shopware Frontends Demo Store" });

watch(
	() => data.value?.listing,
	async (listing) => {
		if (listing) {
			await setInitialListing(listing);
		}
	},
	{ immediate: true },
);

const categoryName = computed(() =>
	getTranslatedProperty(category.value, "name"),
);
const categoryDescription = computed(() =>
	typeof getTranslatedProperty(category.value, "description") === "string"
		? getTranslatedProperty(category.value, "description")
		: "",
);
const categoryImage = computed(() => getCategoryImageUrl(category.value) || "");
const sortingOptions = computed(() =>
	(getSortingOrders.value ?? []).map((sorting) => ({
		label: sorting.label,
		value: sorting.key,
	})),
);
const visibleProducts = computed(() => getElements.value ?? []);

async function pushListingQuery(updates: Record<string, string>) {
	await router.push({
		query: {
			...route.query,
			...updates,
		},
	});
}

async function handleChangePage(page: number) {
	await pushListingQuery({ p: `${page}` });
}

async function handleChangeSize(size: number) {
	await pushListingQuery({
		limit: `${size}`,
		p: "1",
	});
}

async function handleChangeSorting(order: string) {
	await pushListingQuery({
		order,
		p: "1",
	});
}
</script>

<template>
  <div class="text-lg">
    <CmsPage v-if="category?.cmsPage" :content="category.cmsPage" />
  </div>
</template>
