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
import PortraitSpotlight from "./component.vue";

type SpotlightItem = {
	href: string;
	image: string;
	eyebrow: string;
	name: string;
	price: string;
	cta: string;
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
		intro?: string;
		items?: SpotlightItem[];
		ctaLabel?: string;
		limit?: number;
		dataSource?: DataSource;
	}>(),
	{
		rail: "Spotlight",
		title: "Featured pieces",
		intro: "",
		ctaLabel: "Read more →",
		limit: 6,
	},
);

const { getFormattedPrice } = usePrice();
const NuxtLink = resolveComponent("NuxtLink");

function translated(
	value:
		| { translated?: { name?: string | null }; name?: string | null }
		| undefined,
) {
	return value?.translated?.name || value?.name || "";
}

const items = computed<SpotlightItem[]>(() => {
	const limit = props.dataSource?.limit ?? props.limit;
	const matchedProducts = selectIntentMatchedProducts(props.products, {
		rail: props.rail,
		title: props.title,
		intro: props.intro,
		items: props.items,
	});
	if (matchedProducts.length === 0 && props.items?.length) {
		return props.items.slice(0, limit);
	}
	const productItems = matchedProducts.slice(0, limit).map((product) => ({
		href: getProductUrl(product),
		image: productImage(product),
		eyebrow:
			translated(product.manufacturer) ||
			translated(product.deliveryTime) ||
			(product.productNumber ? `No. ${product.productNumber}` : "Selected"),
		name:
			getProductName({ product }) ||
			product.translated?.name ||
			product.name ||
			"",
		price: productPrice(product, getFormattedPrice),
		cta: props.ctaLabel,
	}));
	return productItems;
});
</script>

<template>
  <PortraitSpotlight
    :rail="rail"
    :title="title"
    :intro="intro"
    :items="items"
    :link-component="NuxtLink"
  />
</template>
