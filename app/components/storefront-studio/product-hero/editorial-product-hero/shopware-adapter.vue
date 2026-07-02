<script setup lang="ts">
import {
	getMainImageUrl,
	getProductName,
	getTranslatedProperty,
} from "@shopware/helpers";
import { computed, ref, toRef } from "vue";
import type { Schemas } from "#shopware";
import {
	productImage,
	productPrice,
	productRating,
	productRatingCount,
} from "../../lib/shopware-data";
import ProductHero from "./component.vue";

type ProductHeroImage = { url: string; alt?: string };
type DetailRow = { label: string; value: string };

defineOptions({ inheritAttrs: false });

const props = withDefaults(
	defineProps<{
		product?: Schemas["Product"];
		eyebrow?: string;
		variantLabel?: string;
		quantityLabel?: string;
		addToCartLabel?: string;
		soldOutLabel?: string;
		shippingNote?: string;
		careNote?: string;
	}>(),
	{
		eyebrow: "Product detail",
		variantLabel: "Options",
		quantityLabel: "Quantity",
		addToCartLabel: "Add to cart",
		soldOutLabel: "Unavailable",
		shippingNote: "Shipping calculated at checkout.",
		careNote: "Care information provided where available.",
	},
);

const productRef = toRef(props, "product");
const { getFormattedPrice } = usePrice();
const { pushSuccess, pushError } = useNotifications();
const { addToCart, quantity, getAvailableStock } = useAddToCart(productRef);
const {
	getOptionGroups,
	getSelectedOptions,
	handleChange,
	findVariantForSelectedOptions,
	isLoadingOptions,
} = useProductConfigurator();

const isAdding = ref(false);

const translated = computed(() => props.product.translated ?? {});
const name = computed(
	() => getProductName({ product: props.product }) || props.product.name || "",
);
const subtitle = computed(
	() =>
		props.product.manufacturer?.translated?.name ||
		props.product.manufacturer?.name ||
		translated.value.metaTitle ||
		"",
);
const description = computed(() =>
	plainText(
		translated.value.description || translated.value.metaDescription || "",
	),
);
const price = computed(() => productPrice(props.product, getFormattedPrice));
const rating = computed(() => productRating(props.product));
const ratingCount = computed(() => productRatingCount(props.product));
const sku = computed(() =>
	props.product.productNumber
		? `No. ${props.product.productNumber}`
		: props.product.id,
);
const stockLabel = computed(() => {
	if (!props.product.available) return props.soldOutLabel;
	const stock = getAvailableStock.value;
	if (typeof stock === "number" && stock > 0 && stock <= 6)
		return `${stock} left`;
	return "In stock";
});
const canAddToCart = computed(
	() => !!props.product.available && !isLoadingOptions.value,
);

const images = computed<ProductHeroImage[]>(() => {
	const seen = new Set<string>();
	const out: ProductHeroImage[] = [];
	const main = getMainImageUrl(props.product);
	if (main) {
		seen.add(main);
		out.push({ url: main, alt: name.value });
	}
	for (const item of props.product.media ?? []) {
		const url = item.media?.url;
		if (!url || seen.has(url)) continue;
		seen.add(url);
		out.push({ url, alt: item.media?.translated?.alt || name.value });
	}
	if (out.length > 0) return out;
	const fallback = productImage(props.product);
	return fallback ? [{ url: fallback, alt: name.value }] : [];
});

const variants = computed(() =>
	getOptionGroups.value.map((group) => {
		const groupName =
			getTranslatedProperty(group, "name") || group.name || "Option";
		return {
			name: groupName,
			options:
				group.options?.map((option) => ({
					id: option.id,
					label:
						getTranslatedProperty(option, "name") || option.name || "Option",
					selected: getSelectedOptions.value[groupName] === option.id,
				})) ?? [],
		};
	}),
);

const details = computed<DetailRow[]>(() => {
	const rows: DetailRow[] = [];
	const delivery =
		props.product.deliveryTime?.translated?.name ||
		props.product.deliveryTime?.name;
	if (delivery) rows.push({ label: "Delivery", value: delivery });
	const properties =
		props.product.properties
			?.map((property) => property.translated?.name || property.name)
			.filter(Boolean)
			.join(" / ") || "";
	if (properties) rows.push({ label: "Materials", value: properties });
	return rows;
});

async function onSelectVariant(groupName: string, optionId: string) {
	await handleChange(groupName, optionId);
	const variant = await findVariantForSelectedOptions();
	const seoPath = variant?.seoUrls?.[0]?.seoPathInfo;
	if (seoPath) await navigateTo(`/${seoPath}`);
}

async function onAddToCart() {
	if (isAdding.value) return;
	isAdding.value = true;
	try {
		await addToCart();
		pushSuccess(`${name.value} added to cart`);
	} catch (error) {
		pushError(
			error instanceof Error ? error.message : "Could not add product to cart",
		);
	} finally {
		isAdding.value = false;
	}
}

function plainText(value: string) {
	return value
		.replace(/<[^>]*>/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}
</script>

<template>
  <ProductHero
    v-if="product"
    :eyebrow="eyebrow"
    :name="name"
    :subtitle="subtitle"
    :description="description"
    :price="price"
    :sku="sku"
    :stock-label="stockLabel"
    :rating="rating"
    :rating-count="ratingCount"
    :images="images"
    :variant-label="variantLabel"
    :variants="variants"
    :quantity-label="quantityLabel"
    :quantity="quantity"
    :add-to-cart-label="addToCartLabel"
    :sold-out-label="soldOutLabel"
    :shipping-note="shippingNote"
    :care-note="careNote"
    :details="details"
    :can-add-to-cart="canAddToCart"
    :is-adding="isAdding"
    @update:quantity="quantity = $event"
    @select-variant="onSelectVariant"
    @add-to-cart="onAddToCart"
  />
</template>
