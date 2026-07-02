<script setup lang="ts">
import OversizedSignup from "./component.vue";

withDefaults(
	defineProps<{
		word?: string;
		kicker?: string;
		title?: string;
		body?: string;
		placeholder?: string;
		submit?: string;
		perks?: string[];
	}>(),
	{
		word: "Subscribe.",
		kicker: "The Atelier Letter · Nº 14",
		title: "Twelve weeks at the studio, in your inbox.",
		body: "A single letter at the start of each season — written from the workshop, with field notes, photographs, and a small private preview of the next six pieces.",
		placeholder: "name@studio.com",
		submit: "Join the letter",
		perks: () => [
			"✦ Early access to the drop, 48 hours before",
			"✦ Repair-night invitations",
			"✦ A field-note photograph every Friday",
		],
	},
);

function onSubmit(email: string) {
	// Plug Shopware newsletter subscription here.
	// eslint-disable-next-line no-console
	console.info("[oversized-signup] subscribe", email);
}
</script>

<template>
  <OversizedSignup
    :word="word"
    :kicker="kicker"
    :title="title"
    :body="body"
    :placeholder="placeholder"
    :submit="submit"
    :perks="perks"
    @submit="onSubmit"
  />
</template>
