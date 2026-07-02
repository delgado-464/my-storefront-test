<script setup lang="ts">
import OpeningLine from "./component.vue";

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
  <OpeningLine
    :rail="rail"
    :word-a="wordA"
    :word-b="wordB"
    :word-c="wordC"
    :word-d="wordD"
    :word-e="wordE"
    :word-f="wordF"
    :word-g="wordG"
    :word-h="wordH"
    :word-i="wordI"
    :word-j="wordJ"
    :footer="footer"
  />
</template>
