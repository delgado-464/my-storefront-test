<script setup lang="ts">
import {
	getProductName,
	getProductUrl,
} from "@shopware/helpers";
import { computed, resolveComponent } from "vue";
import type { Schemas } from "#shopware";
import {
	productImage,
	productPrice,
	selectIntentMatchedProducts,
} from "../../lib/shopware-data";
import QuietGrid from "./component.vue";

type QuietGridItem = {
	href: string;
	image: string;
	name: string;
	price: string;
};

type DataSource = {
	kind?: string;
	collectionIds?: string[];
	collectionPaths?: string[];
	limit?: number;
};

const props = withDefaults(
	defineProps<{
		products: Schemas["Product"][];
		rail?: string;
		title?: string;
		items?: QuietGridItem[];
		limit?: number;
		dataSource?: DataSource;
	}>(),
	{
		rail: "All pieces",
		title: "The collection",
		limit: 12,
	},
);

const { getFormattedPrice } = usePrice();
const NuxtLink = resolveComponent("NuxtLink");

const items = computed<QuietGridItem[]>(() => {
	const limit = props.dataSource?.limit ?? props.limit;
	const matchedProducts = selectIntentMatchedProducts(props.products, {
		rail: props.rail,
		title: props.title,
		items: props.items,
	});
	if (matchedProducts.length === 0 && props.items?.length) {
		return props.items.slice(0, limit);
	}
	const productItems = matchedProducts.slice(0, limit).map((product) => ({
		href: getProductUrl(product),
		image: productImage(product),
		name:
			getProductName({ product }) ||
			product.translated?.name ||
			product.name ||
			"",
		price: productPrice(product, getFormattedPrice),
	}));
	return productItems;
});
</script>

<template>
  <QuietGrid
    :rail="rail"
    :title="title"
    :items="items"
    :link-component="NuxtLink"
  />
</template>
