<script setup lang="ts">
withDefaults(
	defineProps<{
		rail?: string;
		wordA?: string;
		wordB?: string;
		wordC?: string;
		wordD?: string;
		wordE?: string;
		wordF?: string;
		wordG?: string;
		wordH?: string;
		wordI?: string;
		wordJ?: string;
		footer?: string;
	}>(),
	{
		rail: "Page one · line one",
		wordA: "It",
		wordB: "was",
		wordC: "a",
		wordD: "cold",
		wordE: "spring,",
		wordF: "and",
		wordG: "the",
		wordH: "coats",
		wordI: "were",
		wordJ: "heavy.",
		footer:
			"— First line of the spring 26 dispatch · written 4 February in Antwerp.",
	},
);
</script>

<template>
  <section class="sf-ol" data-kind="story/opening-line">
    <span class="sf-ol__rail">{{ rail }}</span>
    <h1 class="sf-ol__line">
      <span class="sf-ol__word">{{ wordA }}</span>
      <span class="sf-ol__word sf-ol__word--em">{{ wordB }}</span>
      <span class="sf-ol__word">{{ wordC }}</span>
      <span class="sf-ol__word sf-ol__word--em">{{ wordD }}</span>
      <span class="sf-ol__word">{{ wordE }}</span>
      <span class="sf-ol__word">{{ wordF }}</span>
      <span class="sf-ol__word">{{ wordG }}</span>
      <span class="sf-ol__word sf-ol__word--em">{{ wordH }}</span>
      <span class="sf-ol__word">{{ wordI }}</span>
      <span class="sf-ol__word">{{ wordJ }}</span>
    </h1>
    <p class="sf-ol__foot">{{ footer }}</p>
  </section>
</template>
