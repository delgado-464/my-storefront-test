<script setup lang="ts">
import { resolveComponent } from "vue";
import FullbleedHero from "./component.vue";

type Cta = { label: string; href: string };

withDefaults(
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
		cta: () => ({ label: "Read the field notes", href: "/" }),
		byline: "Photographed in the Cévennes, late October.",
	},
);

const NuxtLink = resolveComponent("NuxtLink");
</script>

<template>
  <FullbleedHero
    :image="image"
    :image-alt="imageAlt"
    :chapter="chapter"
    :edition="edition"
    :coord="coord"
    :eyebrow="eyebrow"
    :title-a="titleA"
    :title-b="titleB"
    :cta="cta"
    :byline="byline"
    :link-component="NuxtLink"
  />
</template>
