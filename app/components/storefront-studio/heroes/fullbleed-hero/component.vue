<script setup lang="ts">
import { computed } from "vue";

type Cta = {
	label: string;
	href: string;
};

const props = withDefaults(
	defineProps<{
		image?: string;
		imageAlt?: string;
		chapter?: string;
		edition?: string;
		coord?: string;
		eyebrow?: string;
		titleA?: string;
		titleB?: string;
		cta?: Cta;
		byline?: string;
		linkComponent?: string | object;
	}>(),
	{
		image:
			"https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2200&q=80",
		imageAlt: "Editorial atmospheric scene",
		chapter: "Chapter 04",
		edition: "Issue №26",
		coord: "48°51′N · 02°21′E",
		eyebrow: "Field journal",
		titleA: "A long road,",
		titleB: "a soft jacket.",
		cta: () => ({ label: "Read the field notes", href: "#" }),
		byline: "Photographed in the Cévennes, late October.",
		linkComponent: "a",
	},
);

const ctaAttrs = computed(() =>
	props.linkComponent === "a"
		? { href: props.cta.href }
		: { to: props.cta.href },
);
</script>

<template>
  <section class="sf-fb" data-kind="heroes/fullbleed-hero">
    <img
      class="sf-fb__media"
      :src="image"
      :alt="imageAlt"
      width="2200"
      height="1400"
      loading="eager"
      fetchpriority="high"
      decoding="async"
    />
    <div class="sf-fb__scrim" aria-hidden="true"></div>

    <header class="sf-fb__rail">
      <span class="sf-fb__chapter">{{ chapter }}</span>
      <span class="sf-fb__line" aria-hidden="true"></span>
      <span class="sf-fb__edition">{{ edition }}</span>
    </header>

    <div class="sf-fb__corner">
      <span class="sf-fb__coord">{{ coord }}</span>
    </div>

    <div class="sf-fb__content">
      <p class="sf-fb__eyebrow">{{ eyebrow }}</p>
      <h1 class="sf-fb__title">
        <span>{{ titleA }}</span>
        <span class="sf-fb__title-em">{{ titleB }}</span>
      </h1>
      <div class="sf-fb__meta">
        <component :is="linkComponent" class="sf-fb__cta" v-bind="ctaAttrs">
          <span>{{ cta.label }}</span>
          <span class="sf-fb__arrow" aria-hidden="true">↗</span>
        </component>
        <p class="sf-fb__byline">{{ byline }}</p>
      </div>
    </div>

    <div class="sf-fb__scroll" aria-hidden="true">
      <span class="sf-fb__scroll-tick"></span>
      <span class="sf-fb__scroll-label">Scroll</span>
    </div>
  </section>
</template>
