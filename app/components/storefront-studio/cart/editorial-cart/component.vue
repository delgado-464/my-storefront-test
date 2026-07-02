<script setup lang="ts">
import { computed } from "vue";

type LinkTarget = string | object;

export type EditorialCartItem = {
	id: string;
	title: string;
	variant?: string;
	meta?: string;
	href?: LinkTarget;
	image?: string;
	quantity: number;
	totalPrice: string;
};

const props = withDefaults(
	defineProps<{
		eyebrow?: string;
		title?: string;
		emptyMessage?: string;
		continueLabel?: string;
		subtotalLabel?: string;
		subtotal?: string;
		taxNote?: string;
		checkoutLabel?: string;
		goToCartLabel?: string;
		items?: EditorialCartItem[];
		isEmpty?: boolean;
		showSecondaryAction?: boolean;
		checkoutHref?: LinkTarget;
		cartHref?: LinkTarget;
		continueHref?: LinkTarget;
		linkComponent?: string | object;
	}>(),
	{
		eyebrow: "Selected for you",
		title: "In your bag",
		emptyMessage: "No pieces selected yet.",
		continueLabel: "Return to collection",
		subtotalLabel: "Subtotal",
		subtotal: "",
		taxNote: "Taxes and shipping calculated at checkout.",
		checkoutLabel: "Proceed to checkout",
		goToCartLabel: "Open full cart",
		items: () => [],
		isEmpty: undefined,
		showSecondaryAction: true,
		checkoutHref: "/checkout",
		cartHref: "/checkout/cart",
		continueHref: "/",
		linkComponent: "a",
	},
);

const emit = defineEmits<{
	removeItem: [id: string];
	updateQuantity: [id: string, quantity: number];
}>();

const empty = computed(() =>
	props.isEmpty != null ? props.isEmpty : props.items.length === 0,
);
function linkAttrs(href: LinkTarget) {
	return props.linkComponent === "a" ? { href } : { to: href };
}
function step(item: EditorialCartItem, delta: number) {
	const next = Math.max(1, (item.quantity || 1) + delta);
	if (next === item.quantity) return;
	emit("updateQuantity", item.id, next);
}
</script>

<template>
  <section class="sf-kte" data-kind="cart/editorial-cart" aria-labelledby="sf-kte-title">
    <header class="sf-kte__head">
      <p class="sf-kte__eyebrow">{{ eyebrow }}</p>
      <h2 class="sf-kte__title" id="sf-kte-title">{{ title }}</h2>
    </header>

    <div v-if="empty" class="sf-kte__empty">
      <p class="sf-kte__empty-text">{{ emptyMessage }}</p>
      <component :is="linkComponent" class="sf-kte__empty-cta" v-bind="linkAttrs(continueHref)">{{ continueLabel }}</component>
    </div>

    <template v-else>
      <ul class="sf-kte__list" role="list">
        <li v-for="item in items" :key="item.id" class="sf-kte__row">
          <component :is="linkComponent" class="sf-kte__image" aria-hidden="true" tabindex="-1" v-bind="linkAttrs(item.href ?? '#')">
            <img v-if="item.image" :src="item.image" :alt="''" />
          </component>
          <div class="sf-kte__body">
            <p v-if="item.meta" class="sf-kte__meta">{{ item.meta }}</p>
            <component :is="linkComponent" class="sf-kte__name" v-bind="linkAttrs(item.href ?? '#')">{{ item.title }}</component>
            <p v-if="item.variant" class="sf-kte__variant">{{ item.variant }}</p>
            <div class="sf-kte__controls">
              <div class="sf-kte__qty" role="group" :aria-label="`${item.title} quantity`">
                <button type="button" aria-label="Decrease quantity" @click="step(item, -1)">−</button>
                <span aria-live="polite">{{ item.quantity }}</span>
                <button type="button" aria-label="Increase quantity" @click="step(item, 1)">+</button>
              </div>
              <button type="button" class="sf-kte__remove" :aria-label="`Remove ${item.title} from cart`" @click="emit('removeItem', item.id)">Remove</button>
            </div>
          </div>
          <span class="sf-kte__price">{{ item.totalPrice }}</span>
        </li>
      </ul>

      <footer class="sf-kte__summary">
        <div class="sf-kte__summary-row">
          <span class="sf-kte__summary-label">{{ subtotalLabel }}</span>
          <span class="sf-kte__summary-value">{{ subtotal }}</span>
        </div>
        <p class="sf-kte__tax">{{ taxNote }}</p>
        <div class="sf-kte__actions">
          <component :is="linkComponent" class="sf-kte__checkout" v-bind="linkAttrs(checkoutHref)">{{ checkoutLabel }}</component>
          <component v-if="showSecondaryAction" :is="linkComponent" class="sf-kte__view" v-bind="linkAttrs(cartHref)">{{ goToCartLabel }}</component>
        </div>
      </footer>
    </template>
  </section>
</template>
