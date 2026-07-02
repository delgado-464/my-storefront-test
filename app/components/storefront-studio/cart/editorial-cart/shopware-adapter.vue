<script setup lang="ts">
import { computed, resolveComponent } from "vue";
import { cartSubtotalPrice, mapCartItems } from "../../lib/shopware-data";
import EditorialCart from "./component.vue";

defineOptions({ inheritAttrs: false });

const props = withDefaults(
	defineProps<{
		eyebrow?: string;
		title?: string;
		emptyMessage?: string;
		continueLabel?: string;
		subtotalLabel?: string;
		taxNote?: string;
		checkoutLabel?: string;
		goToCartLabel?: string;
		showSecondaryAction?: boolean;
	}>(),
	{
		eyebrow: "Selected for you",
		title: "In your bag",
		emptyMessage: "No pieces selected yet.",
		continueLabel: "Return to collection",
		subtotalLabel: "Subtotal",
		taxNote: "Taxes and shipping calculated at checkout.",
		checkoutLabel: "Proceed to checkout",
		goToCartLabel: "Open full cart",
		showSecondaryAction: true,
	},
);

const {
	cart,
	cartItems,
	subtotal,
	isEmpty,
	removeItemById,
	changeProductQuantity,
} = useCart();
const { getFormattedPrice } = usePrice();
const NuxtLink = resolveComponent("NuxtLink");

const items = computed(() =>
	mapCartItems(cartItems.value, getFormattedPrice).map((item) => ({
		...item,
		meta: item.variant ? item.variant.split(" / ")[0] : "",
	})),
);
const subtotalDisplay = computed(() =>
	cartSubtotalPrice(
		cart.value,
		subtotal.value,
		cartItems.value,
		getFormattedPrice,
	),
);

function handleRemove(id: string) {
	removeItemById(id);
}
function handleUpdateQuantity(id: string, quantity: number) {
	changeProductQuantity({ id, quantity });
}
</script>

<template>
  <EditorialCart
    :eyebrow="eyebrow"
    :title="title"
    :items="items"
    :is-empty="isEmpty"
    :subtotal="subtotalDisplay"
    :empty-message="emptyMessage"
    :continue-label="continueLabel"
    :subtotal-label="subtotalLabel"
    :tax-note="taxNote"
    :checkout-label="checkoutLabel"
    :go-to-cart-label="goToCartLabel"
    :show-secondary-action="showSecondaryAction"
    :link-component="NuxtLink"
    @remove-item="handleRemove"
    @update-quantity="handleUpdateQuantity"
  />
</template>
