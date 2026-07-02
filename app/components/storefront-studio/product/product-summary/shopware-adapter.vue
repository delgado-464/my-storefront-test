<script setup lang="ts">
import { getProductName } from "@shopware/helpers";
import { computed } from "vue";
import type { Schemas } from "#shopware";
import {
	productPrice,
	productRating,
	productRatingCount,
} from "../../lib/shopware-data";
import ProductSummary from "./component.vue";

defineOptions({ inheritAttrs: false });

const props = withDefaults(
	defineProps<{
		product?: Schemas["Product"];
		priceNote?: string;
	}>(),
	{
		priceNote: "Includes VAT where applicable",
	},
);

const { getFormattedPrice } = usePrice();

const translated = computed(() => props.product.translated ?? {});
const title = computed(
	() => getProductName({ product: props.product }) || props.product.name || "",
);
const sub = computed(
	() =>
		translated.value.metaTitle ||
		props.product.manufacturer?.translated?.name ||
		"",
);
const description = computed(
	() => translated.value.description || translated.value.metaDescription || "",
);
const price = computed(() => productPrice(props.product, getFormattedPrice));
const rating = computed(() => productRating(props.product));
const ratingCount = computed(() => productRatingCount(props.product));
const delivery = computed(
	() => props.product.deliveryTime?.translated?.name || "Ready soon",
);
const composition = computed(
	() =>
		props.product.properties
			?.map((property) => property.translated?.name || property.name)
			.filter(Boolean)
			.join(" / ") || "See product details",
);
const fit = computed(
	() =>
		props.product.options
			?.map((option) => option.translated?.name || option.name)
			.filter(Boolean)
			.join(" / ") || "Select options above",
);

const chips = computed(() => [
	props.product.available ? "Available" : "Limited availability",
	delivery.value,
	props.product.productNumber
		? `No. ${props.product.productNumber}`
		: "Shopware product",
]);

const notes = computed(() => ({
	composition: composition.value,
	fit: fit.value,
	care: "Follow the care guidance supplied with this product.",
}));
</script>

<template>
  <ProductSummary
    v-if="product"
    :title="title"
    :sub="sub"
    :price="price"
    :price-note="priceNote"
    :rating="rating"
    :rating-count="ratingCount"
    :chips="chips"
    :description="description"
    :notes="notes"
  />
</template>
