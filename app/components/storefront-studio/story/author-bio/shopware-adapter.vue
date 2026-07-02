<script setup lang="ts">
import AuthorBio from "./component.vue";

withDefaults(
	defineProps<{
		portrait?: string;
		portraitAlt?: string;
		caption?: string;
		rail?: string;
		name?: string;
		role?: string;
		bio?: string;
		lives?: string;
		trained?: string;
		current?: string;
		contact?: string;
	}>(),
	{
		portrait:
			"https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80",
		portraitAlt: "",
		caption: "Beata Marquet · in the workshop · March 26",
		rail: "About the author",
		name: "Beata Marquet",
		role: "— is the founder of Maison Marquet and the head of its small workshop in Antwerp.",
		bio: "She trained as a pattern-cutter in Florence, worked for ten years at a larger house in Paris, and opened the studio on the Kloosterstraat in 2019. She lives nearby with a daughter and a long history of stubbornness about cuffs.",
		lives: "Antwerp, Belgium.",
		trained: "Polimoda, Florence · with two years in a Como dyehouse.",
		current: "Writing a small book about wool, due 2027.",
		contact: "beata@maisonmarquet.be · Mondays only, please.",
	},
);
</script>

<template>
  <AuthorBio
    :portrait="portrait"
    :portrait-alt="portraitAlt"
    :caption="caption"
    :rail="rail"
    :name="name"
    :role="role"
    :bio="bio"
    :lives="lives"
    :trained="trained"
    :current="current"
    :contact="contact"
  />
</template>
