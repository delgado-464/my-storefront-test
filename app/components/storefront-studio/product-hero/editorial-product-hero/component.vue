<script setup lang="ts">
type ProductHeroImage = { url: string; alt?: string };
type VariantOption = {
	id: string;
	label: string;
	selected?: boolean;
	disabled?: boolean;
};
type VariantGroup = { name: string; options: VariantOption[] };
type DetailRow = { label: string; value: string };

const props = withDefaults(
	defineProps<{
		eyebrow?: string;
		name?: string;
		subtitle?: string;
		description?: string;
		price?: string;
		sku?: string;
		stockLabel?: string;
		rating?: string;
		ratingCount?: string;
		images?: ProductHeroImage[];
		variantLabel?: string;
		variants?: VariantGroup[];
		quantityLabel?: string;
		quantity?: number;
		addToCartLabel?: string;
		soldOutLabel?: string;
		shippingNote?: string;
		careNote?: string;
		details?: DetailRow[];
		canAddToCart?: boolean;
		isAdding?: boolean;
	}>(),
	{
		eyebrow: "Hand-finished edition",
		name: "Brass Sconce — Linen Shade",
		subtitle: "Hand-forged brass with a natural linen shade.",
		description:
			"A quiet study in proportion: a slender brass arm emerges from a turned back-plate, meeting a softly flared linen shade for an even upward glow.",
		price: "$320",
		sku: "AL-1024",
		stockLabel: "In stock",
		rating: "4.9",
		ratingCount: "68 reviews",
		images: () => [
			{
				url: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1400&q=80",
				alt: "Handcrafted product",
			},
		],
		variantLabel: "Finish",
		variants: () => [
			{
				name: "Finish",
				options: [
					{ id: "brass", label: "Aged brass", selected: true },
					{ id: "blackened", label: "Blackened brass" },
					{ id: "nickel", label: "Polished nickel" },
				],
			},
		],
		quantityLabel: "Qty",
		quantity: 1,
		addToCartLabel: "Add to cart",
		soldOutLabel: "Unavailable",
		shippingNote: "Ships in 3–5 studio days.",
		careNote: "Dust with a dry cloth; brass will patina naturally.",
		details: () => [],
		canAddToCart: true,
		isAdding: false,
	},
);

const emit = defineEmits<{
	"update:quantity": [quantity: number];
	"select-variant": [groupName: string, optionId: string];
	"add-to-cart": [];
}>();

function setQuantity(next: number) {
	emit("update:quantity", Math.max(1, next));
}
function selectVariant(groupName: string, optionId: string) {
	emit("select-variant", groupName, optionId);
}
</script>

<template>
  <section class="sf-eph" data-kind="product-hero/editorial-product-hero">
    <aside class="sf-eph__rail" aria-hidden="true">
      <span class="sf-eph__rail-section">{{ eyebrow }}</span>
      <span class="sf-eph__rail-dot"></span>
      <span class="sf-eph__rail-meta">Volume 04 · Spring</span>
      <span class="sf-eph__rail-dot"></span>
      <span class="sf-eph__rail-meta">{{ stockLabel }}</span>
    </aside>

    <div class="sf-eph__lead">
      <span class="sf-eph__kicker">No. {{ sku }}</span>
      <h1 class="sf-eph__title">{{ name }}</h1>
      <p v-if="subtitle" class="sf-eph__deck">{{ subtitle }}</p>
    </div>

    <figure class="sf-eph__stage">
      <img :src="images[0]?.url" :alt="images[0]?.alt || name" width="1200" height="1500" loading="eager" fetchpriority="high" decoding="async" />
      <figcaption class="sf-eph__credit">Photographed in studio</figcaption>
    </figure>

    <div class="sf-eph__body">
      <p v-if="description" class="sf-eph__story">{{ description }}</p>

      <div class="sf-eph__pricerow">
        <span class="sf-eph__price-label">From</span>
        <span class="sf-eph__price">{{ price }}</span>
        <span v-if="rating" class="sf-eph__rating"><span aria-hidden="true">★★★★★</span> {{ rating }} · {{ ratingCount }}</span>
      </div>

      <div v-for="group in variants" :key="group.name" class="sf-eph__variants">
        <span class="sf-eph__label">{{ group.name }}</span>
        <div class="sf-eph__swatches">
          <button
            v-for="option in group.options"
            :key="option.id"
            :class="['sf-eph__swatch', { 'sf-eph__swatch--selected': option.selected }]"
            type="button"
            :disabled="option.disabled"
            @click="selectVariant(group.name, option.id)"
          >{{ option.label }}</button>
        </div>
      </div>

      <div class="sf-eph__purchase">
        <label class="sf-eph__qty">
          <span>{{ quantityLabel }}</span>
          <span class="sf-eph__stepper">
            <button type="button" @click="setQuantity(quantity - 1)">&minus;</button>
            <strong>{{ quantity }}</strong>
            <button type="button" @click="setQuantity(quantity + 1)">+</button>
          </span>
        </label>
        <button class="sf-eph__cta" type="button" :disabled="!canAddToCart || isAdding" @click="emit('add-to-cart')">
          <span>{{ canAddToCart ? addToCartLabel : soldOutLabel }}</span>
          <span class="sf-eph__cta-arrow" aria-hidden="true">&rarr;</span>
        </button>
      </div>

      <dl class="sf-eph__meta">
        <div><dt>Shipping</dt><dd>{{ shippingNote }}</dd></div>
        <div><dt>Care</dt><dd>{{ careNote }}</dd></div>
        <div v-for="detail in details" :key="detail.label"><dt>{{ detail.label }}</dt><dd>{{ detail.value }}</dd></div>
      </dl>
    </div>
  </section>
</template>
