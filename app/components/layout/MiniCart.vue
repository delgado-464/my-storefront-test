<script setup lang="ts">
import { onClickOutside } from "@vueuse/core";
import CartEditorialCartAdapter from "~/components/storefront-studio/cart/editorial-cart/shopware-adapter.vue";

const { cartItems } = useCart();

const emit = defineEmits<{
	closeMiniCart: [];
}>();

const miniCartContainer = useTemplateRef("miniCartContainer");

function handleCloseMiniCart() {
	emit("closeMiniCart");
}

watch(cartItems, () => {
	if (cartItems.value.length === 0) {
		handleCloseMiniCart();
	}
});

onClickOutside(miniCartContainer, () => {
	handleCloseMiniCart();
});
const cartFields = {
  "eyebrow": "Your Cart",
  "title": "Your Selections",
  "emptyMessage": "Your cart is empty – start adding some pieces.",
  "continueLabel": "Continue Shopping",
  "subtotalLabel": "Subtotal",
  "subtotal": "$0.00",
  "taxNote": "Taxes calculated at checkout",
  "checkoutLabel": "Proceed to Checkout",
  "goToCartLabel": "View Cart"
} satisfies Record<string, unknown>;
</script>

<template>
  <div ref="miniCartContainer" class="storefront-studio-mini-cart">
    <div data-storefront-builder-component="true" data-route-id="cart" data-component-index="0" data-component-type="cart/editorial-cart" data-kind="shopware-cart">
      <CartEditorialCartAdapter v-bind="cartFields" />
    </div>
  </div>
</template>

<style scoped>
.storefront-studio-mini-cart {
  z-index: 20;
  width: 100%;
  max-width: 480px;
  padding: clamp(16px, 3vw, 24px);
  background: var(--sf-color-bg, #fff);
}
</style>
