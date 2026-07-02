<script setup lang="ts">
type ProductNotes = {
	composition: string;
	fit: string;
	care: string;
};

withDefaults(
	defineProps<{
		title?: string;
		sub?: string;
		price?: string;
		priceNote?: string;
		rating?: string;
		ratingCount?: string;
		ratingFill?: string;
		chips?: string[];
		description?: string;
		notes?: ProductNotes;
	}>(),
	{
		title: "The long coat in undyed wool",
		sub: "Single-breasted, no lining, finished by hand in Antwerp.",
		price: "EUR 620",
		priceNote: "Includes EU duty",
		rating: "4.8",
		ratingCount: "(38)",
		ratingFill: "96%",
		chips: () => ["Numbered 014 / 200", "Ships in 7 days", "Forever repair"],
		description:
			"A long, single-breasted coat in undyed virgin wool, woven for us by the same mill outside Huddersfield since 2018. The body is unlined; the sleeves are half-lined in heavy cotton. The buttons are corozo, the threadwork is by hand.",
		notes: () => ({
			composition: "100% virgin wool, Huddersfield",
			fit: "True to size / easy through the shoulder",
			care: "Dry clean. Brush back into shape.",
		}),
	},
);
</script>

<template>
  <section class="sf-ps" data-kind="product/product-summary">
    <div class="sf-ps__head">
      <button class="sf-ps__share" type="button" aria-label="Share">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
          <path d="M4 12v8h16v-8" />
          <path d="M12 3v13M7 8l5-5 5 5" />
        </svg>
      </button>
    </div>

    <h1 class="sf-ps__title">{{ title }}</h1>
    <p class="sf-ps__sub">{{ sub }}</p>

    <div class="sf-ps__price-row">
      <div class="sf-ps__price">
        <span class="sf-ps__amount">{{ price }}</span>
        <span class="sf-ps__delta">{{ priceNote }}</span>
      </div>
      <div v-if="rating" class="sf-ps__rating">
        <span class="sf-ps__stars" role="img" :aria-label="`Rating ${rating} of 5`">
          <span class="sf-ps__stars-empty" aria-hidden="true">*****</span>
          <span class="sf-ps__stars-fill" aria-hidden="true" :style="{ '--fill': ratingFill }">*****</span>
        </span>
        <span class="sf-ps__rating-n">{{ rating }}</span>
        <span class="sf-ps__rating-c">{{ ratingCount }}</span>
      </div>
    </div>

    <ul class="sf-ps__chips">
      <li v-for="(chip, index) in chips.slice(0, 3)" :key="`${chip}-${index}`" class="sf-ps__chip">
        <svg v-if="index === 0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3">
          <path d="M3 12h18M12 3v18" />
        </svg>
        <svg v-else-if="index === 1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3">
          <path d="M12 3 4 6v6c0 5 3.4 7.7 8 9 4.6-1.3 8-4 8-9V6l-8-3z" />
        </svg>
        <span>{{ chip }}</span>
      </li>
    </ul>

    <div class="sf-ps__desc-row">
      <div class="sf-ps__desc">
        <p>{{ description }}</p>
      </div>
      <ul class="sf-ps__notes">
        <li>
          <span>Composition</span>
          <strong>{{ notes.composition }}</strong>
        </li>
        <li>
          <span>Fit</span>
          <strong>{{ notes.fit }}</strong>
        </li>
        <li>
          <span>Care</span>
          <strong>{{ notes.care }}</strong>
        </li>
      </ul>
    </div>
  </section>
</template>
