<script setup lang="ts">
import Manifesto from "./component.vue";

type Point = {
	title: string;
	body: string;
};

withDefaults(
	defineProps<{
		rail?: string;
		lineA?: string;
		lineB?: string;
		lineC?: string;
		points?: Point[];
		signoff?: string;
	}>(),
	{
		rail: "A small declaration",
		lineA: "We make six garments,",
		lineB: "twice a year,",
		lineC: "and we make them properly.",
		points: () => [
			{
				title: "Small batches.",
				body: "Every season is limited to two hundred numbered pieces per garment, made in one workshop, in one twelve-week cycle.",
			},
			{
				title: "Honest materials.",
				body: "Yorkshire wool, Como linen, undyed Japanese cotton, English nubuck. Nothing is dyed darker than it needs to be.",
			},
			{
				title: "Forever repair.",
				body: "Bring back any piece you own — at any age, in any condition — and we will mend or remake it, free of charge, for the life of the garment.",
			},
		],
		signoff: "— The studio, Antwerp",
	},
);
</script>

<template>
  <Manifesto
    :rail="rail"
    :line-a="lineA"
    :line-b="lineB"
    :line-c="lineC"
    :points="points"
    :signoff="signoff"
  />
</template>
