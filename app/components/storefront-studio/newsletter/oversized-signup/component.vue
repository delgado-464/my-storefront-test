<script setup lang="ts">
import { ref } from "vue";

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

const emit = defineEmits<(event: "submit", email: string) => void>();

const email = ref("");
const submitting = ref(false);
const submitted = ref(false);

const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function handleSubmit() {
	if (!emailPattern.test(email.value)) return;
	emit("submit", email.value);
	submitted.value = true;
	submitting.value = true;
	setTimeout(() => {
		submitted.value = false;
		submitting.value = false;
		email.value = "";
	}, 2400);
}
</script>

<template>
  <section class="sf-os" data-kind="newsletter/oversized-signup">
    <div class="sf-os__mark" aria-hidden="true">
      <span class="sf-os__word">{{ word }}</span>
      <span class="sf-os__shadow">{{ word }}</span>
    </div>
    <div class="sf-os__panel">
      <p class="sf-os__kicker">{{ kicker }}</p>
      <h2 class="sf-os__title">{{ title }}</h2>
      <p class="sf-os__body">{{ body }}</p>
      <form class="sf-os__form" @submit.prevent="handleSubmit">
        <input
          v-model="email"
          type="email"
          :placeholder="placeholder"
          autocomplete="email"
          :disabled="submitting"
        />
        <button type="submit" :disabled="submitting">
          <span>{{ submitted ? "Subscribed ✓" : submit }}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </button>
      </form>
      <ul class="sf-os__perks">
        <li v-for="(perk, index) in perks" :key="index">{{ perk }}</li>
      </ul>
    </div>
  </section>
</template>
