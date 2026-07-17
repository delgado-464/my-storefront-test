<script setup lang="ts">
import ProductGallery from "./component.vue";

withDefaults(
	defineProps<{
		thumbs?: string[];
		moreLabel?: string;
		hero?: string;
		heroAlt?: string;
		captionNo?: string;
		captionName?: string;
		side?: string;
		sideAlt?: string;
		sideCap?: string;
	}>(),
	{
		thumbs: () => [
			"https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=240&q=70",
			"https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=240&q=70",
			"https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=240&q=70",
			"https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=240&q=70",
		],
		moreLabel: "+12 looks",
		hero:
			"https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1400&q=80",
		heroAlt: "Featured view",
		captionNo: "View 1 / 5",
		captionName: "Front, in natural light",
		side:
			"https://images.unsplash.com/photo-1556905200-279565513a2d?auto=format&fit=crop&w=900&q=80",
		sideAlt: "",
		sideCap: "Detail · the hand-finished sleeve",
	},
);
</script>

<template>
  <ProductGallery
    :thumbs="thumbs"
    :more-label="moreLabel"
    :hero="hero"
    :hero-alt="heroAlt"
    :caption-no="captionNo"
    :caption-name="captionName"
    :side="side"
    :side-alt="sideAlt"
    :side-cap="sideCap"
  />
</template>
