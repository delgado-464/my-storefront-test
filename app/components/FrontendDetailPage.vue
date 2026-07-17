<script setup lang="ts">
import ProductHeroEditorialProductHeroAdapter from "~/components/storefront-studio/product-hero/editorial-product-hero/shopware-adapter.vue";
import ProductProductGalleryAdapter from "~/components/storefront-studio/product/product-gallery/shopware-adapter.vue";
import ProductProductSummaryAdapter from "~/components/storefront-studio/product/product-summary/shopware-adapter.vue";
import { useEntityPageHead } from "#imports";

const props = defineProps<{
	navigationId: string;
}>();

const { search } = useProductSearch();
const errors = ref<string[]>([]);

const { data, error } = await useAsyncData(
	`cmsProduct${props.navigationId}`,
	async () => {
		const responses = await Promise.allSettled([
			search(props.navigationId, {
				withCmsAssociations: true,
				associations: {
					seoUrls: {},
					media: {},
					manufacturer: {},
					properties: {
						associations: {
							group: {},
						},
					},
					options: {
						associations: {
							group: {},
						},
					},
					deliveryTime: {},
					productReviews: {},
				},
			}),
		]);

		for (const response of responses) {
			if (response.status === "rejected") {
				console.error("[FrontendDetailPage.vue]", response.reason.message);
				errors.value.push(response.reason.message);
			}
		}

		return {
			productResponse: responses[0].status === "fulfilled" ? responses[0].value : null,
		};
	},
);
const productResponse = data.value?.productResponse;

if (!productResponse) {
	const statusMessage = error.value?.message || errors.value.join(", ");
	console.error("[FrontendDetailPage.vue]", statusMessage);
	throw createError({
		statusCode: 500,
		message: statusMessage,
	});
}

useProductJsonLD(productResponse.product);

const { product } = useProduct(productResponse.product, productResponse.configurator);

useEntityPageHead(product, { mainShopTitle: "Shopware Frontends Demo Store" });

const componentFields0 = {
  "eyebrow": "Limited Edition",
  "variantLabel": "Select Variant",
  "quantityLabel": "Quantity",
  "addToCartLabel": "Add to Cart",
  "soldOutLabel": "Sold Out",
  "shippingNote": "Free worldwide shipping",
  "careNote": "Hand wash only"
} satisfies Record<string, unknown>;
const componentFields1 = {
  "priceNote": "Limited run – 15 pieces"
} satisfies Record<string, unknown>;
const componentFields2 = {
  "thumbs": [
    "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=1600&q=80"
  ],
  "moreLabel": "+2 more views",
  "hero": "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1600&q=80",
  "captionNo": "01",
  "captionName": "Studio View",
  "side": "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1600&q=80",
  "sideCap": "Close‑up detail"
} satisfies Record<string, unknown>;
</script>

<template>
  <div v-if="product" class="storefront-studio-route storefront-studio-route--product">
    <div data-storefront-builder-component="true" data-route-id="product-template" data-component-index="0" data-component-type="product-hero/editorial-product-hero" data-kind="shopware-product-hero">
      <ProductHeroEditorialProductHeroAdapter v-bind="componentFields0" :product="product" />
    </div>
    <div data-storefront-builder-component="true" data-route-id="product-template" data-component-index="1" data-component-type="product/product-summary" data-kind="shopware-product-detail">
      <ProductProductSummaryAdapter v-bind="componentFields1" :product="product" />
    </div>
    <div data-storefront-builder-component="true" data-route-id="product-template" data-component-index="2" data-component-type="product/product-gallery" data-kind="static-section">
      <ProductProductGalleryAdapter v-bind="componentFields2" :product="product" />
    </div>


  </div>
  <div v-else class="container mx-auto bg-white flex flex-col">
    <span>Product is missing.</span>
  </div>
</template>
