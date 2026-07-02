<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
	defineProps<{
		eyebrow?: string;
		title?: string;
		helper?: string;
		placeholder?: string;
		buttonLabel?: string;
		modelValue?: string;
	}>(),
	{
		eyebrow: "Search",
		title: "Find the right piece.",
		helper: "Search by room, material, maker, or mood.",
		placeholder: "Pendant lamp, oak, mirror...",
		buttonLabel: "Search",
		modelValue: "",
	},
);

const emit = defineEmits<{
	"update:modelValue": [value: string];
	submit: [value: string];
}>();

const query = computed({
	get: () => props.modelValue,
	set: (value: string) => emit("update:modelValue", value),
});

function onSubmit() {
	emit("submit", query.value.trim());
}
</script>

<template>
  <section class="sf-rs" data-kind="search/refined-search" aria-labelledby="sf-rs-title">
    <div class="sf-rs__inner">
      <div class="sf-rs__copy">
        <p class="sf-rs__eyebrow">{{ eyebrow }}</p>
        <h1 class="sf-rs__title" id="sf-rs-title">{{ title }}</h1>
        <p class="sf-rs__helper">{{ helper }}</p>
      </div>
      <form class="sf-rs__form" action="/search" method="get" role="search" @submit.prevent="onSubmit">
        <label class="sf-rs__label" for="sf-rs-query">Search products</label>
        <div class="sf-rs__control">
          <input
            id="sf-rs-query"
            v-model="query"
            class="sf-rs__input"
            name="search"
            type="search"
            :placeholder="placeholder"
            autocomplete="off"
          />
          <button class="sf-rs__button" type="submit">{{ buttonLabel }}</button>
        </div>
      </form>
    </div>
  </section>
</template>
