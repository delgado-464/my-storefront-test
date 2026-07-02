<script setup lang="ts">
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

function pad(index: number) {
	return String(index + 1).padStart(2, "0");
}
</script>

<template>
  <section class="sf-mf" data-kind="editorial/manifesto">
    <div class="sf-mf__mark" aria-hidden="true">
      <span class="sf-mf__star">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
          <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" stroke-linecap="round"/>
          <circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none"/>
        </svg>
      </span>
    </div>
    <p class="sf-mf__rail">{{ rail }}</p>
    <h2 class="sf-mf__title">
      <span class="sf-mf__line">{{ lineA }}</span>
      <span class="sf-mf__line sf-mf__line--em">{{ lineB }}</span>
      <span class="sf-mf__line">{{ lineC }}</span>
    </h2>
    <div class="sf-mf__columns">
      <div v-for="(point, index) in points" :key="index" class="sf-mf__col">
        <span class="sf-mf__no">{{ pad(index) }}</span>
        <h3 class="sf-mf__h">{{ point.title }}</h3>
        <p>{{ point.body }}</p>
      </div>
    </div>
    <p class="sf-mf__signoff">{{ signoff }}</p>
  </section>
</template>
