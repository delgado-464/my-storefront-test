<script setup lang="ts">
type Prop = {
	title: string;
	body: string;
};

type Metric = {
	number: string;
	label: string;
	sub: string;
};

withDefaults(
	defineProps<{
		image?: string;
		imageAlt?: string;
		stamp?: string;
		rail?: string;
		titleA?: string;
		titleB?: string;
		props?: Prop[];
		metric?: Metric;
	}>(),
	{
		image:
			"https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80",
		imageAlt: "",
		stamp: "In studio · spring twenty-six",
		rail: "A short list",
		titleA: "Reasons it costs more,",
		titleB: "and lasts longer.",
		props: () => [
			{
				title: "Hand-finished, in one workshop",
				body: "The whole garment is touched by two pairs of hands, no more.",
			},
			{
				title: "Cloth from one mill",
				body: "Yorkshire wool, Como linen — sourced direct, never via brokers.",
			},
			{
				title: "Made in twelve-week batches",
				body: "Two hundred numbered pieces, then we stop. No restocks of the same form.",
			},
			{
				title: "Forever repair, no questions",
				body: "For the life of the garment, mended at our cost in the workshop.",
			},
		],
		metric: () => ({
			number: "15 yrs",
			label: "Median lifespan",
			sub: "of an Atelier Aalto coat, before its first repair",
		}),
	},
);
</script>

<template>
  <section class="sf-vp" data-kind="features/value-props">
    <figure class="sf-vp__art">
      <img
        :src="image"
        :alt="imageAlt"
        width="900"
        height="1200"
        loading="lazy"
        decoding="async"
      />
      <span class="sf-vp__stamp">
        <span class="sf-vp__stamp-ring" aria-hidden="true"></span>
        <span>{{ stamp }}</span>
      </span>
    </figure>
    <div class="sf-vp__body">
      <p class="sf-vp__rail">{{ rail }}</p>
      <h2 class="sf-vp__title">
        <span>{{ titleA }}</span>
        <em>{{ titleB }}</em>
      </h2>
      <ul class="sf-vp__list">
        <li v-for="(prop, index) in props.slice(0, 4)" :key="`${prop.title}-${index}`">
          <span class="sf-vp__tick" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m6 12 4 4 8-9"/></svg>
          </span>
          <div>
            <h3>{{ prop.title }}</h3>
            <p>{{ prop.body }}</p>
          </div>
        </li>
      </ul>
      <div class="sf-vp__metric">
        <span class="sf-vp__metric-n">{{ metric.number }}</span>
        <div class="sf-vp__metric-text">
          <span class="sf-vp__metric-label">{{ metric.label }}</span>
          <span class="sf-vp__metric-sub">{{ metric.sub }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
