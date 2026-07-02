<script setup lang="ts">
import ValueProps from "./component.vue";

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
  <ValueProps
    :image="image"
    :image-alt="imageAlt"
    :stamp="stamp"
    :rail="rail"
    :title-a="titleA"
    :title-b="titleB"
    :props="props"
    :metric="metric"
  />
</template>
