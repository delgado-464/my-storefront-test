<script setup lang="ts">
import CartEditorialCartAdapter from "~/components/storefront-studio/cart/editorial-cart/shopware-adapter.vue";

useCart();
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
  <div class="storefront-studio-cart-page">
    <div data-storefront-builder-component="true" data-route-id="cart" data-component-index="0" data-component-type="cart/editorial-cart" data-kind="shopware-cart">
      <CartEditorialCartAdapter v-bind="cartFields" />
    </div>
  </div>
</template>

<style scoped>
.storefront-studio-cart-page {
  width: 100%;
  max-width: var(--sf-w-wide, 1320px);
  margin-inline: auto;
  padding-inline: clamp(16px, 4vw, 32px);
  padding-block: clamp(24px, 5vw, 56px);
}
</style>
