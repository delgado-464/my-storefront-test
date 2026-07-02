<script setup lang="ts">
import { ref, watch } from "vue";
import type { LocationQueryRaw } from "vue-router";
import RefinedSearch from "./component.vue";

withDefaults(
	defineProps<{
		eyebrow?: string;
		title?: string;
		helper?: string;
		placeholder?: string;
		buttonLabel?: string;
	}>(),
	{
		eyebrow: "Search",
		title: "Find the right piece.",
		helper: "Search by room, material, maker, or mood.",
		placeholder: "Pendant lamp, oak, mirror...",
		buttonLabel: "Search",
	},
);

const route = useRoute();
const router = useRouter();
const searchTerm = ref(
	typeof route.query.search === "string" ? route.query.search : "",
);

watch(
	() => route.query.search,
	(value) => {
		searchTerm.value = typeof value === "string" ? value : "";
	},
);

async function submitSearch(value: string) {
	const trimmed = value.trim();
	const query: LocationQueryRaw = { ...route.query };
	if (trimmed) {
		query.search = trimmed;
	} else {
		query.search = undefined;
	}
	await router.push({ path: "/search", query });
}
</script>

<template>
  <RefinedSearch
    v-model="searchTerm"
    :eyebrow="eyebrow"
    :title="title"
    :helper="helper"
    :placeholder="placeholder"
    :button-label="buttonLabel"
    @submit="submitSearch"
  />
</template>
