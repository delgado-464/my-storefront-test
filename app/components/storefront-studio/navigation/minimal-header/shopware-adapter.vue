<script setup lang="ts">
import { getCategoryRoute, getTranslatedProperty } from "@shopware/helpers";
import { computed, resolveComponent } from "vue";
import MinimalHeader from "./component.vue";

type LinkTarget = string | object;
type NavLink = string | { label?: string; href?: LinkTarget };

const props = withDefaults(
	defineProps<{
		links?: NavLink[];
		brand?: string;
		est?: string;
		bagCount?: string | number;
	}>(),
	{
		links: () => ["Shop", "Lookbook", "Journal"],
		brand: "Atelier Aalto",
		est: "Est. 2017",
		bagCount: undefined,
	},
);

const emit = defineEmits<{
	openSearch: [];
	openCart: [];
}>();

const { count } = useCart();
const { navigationElements } = useNavigation({ type: "main-navigation" });

const merchantLinks = computed<NavLink[]>(() =>
	(navigationElements.value ?? [])
		.map((item) => ({
			label: getTranslatedProperty(item, "name"),
			href: getCategoryRoute(item),
		}))
		.filter((link) => link.label && link.href)
		.slice(0, 3),
);

const visibleBagCount = computed(() => count.value ?? props.bagCount ?? 0);
const visibleLinks = computed(() =>
	merchantLinks.value.length ? merchantLinks.value : props.links,
);
const NuxtLink = resolveComponent("NuxtLink");
</script>

<template>
  <MinimalHeader
    :links="visibleLinks"
    :brand="brand"
    :est="est"
    :bag-count="visibleBagCount"
    :link-component="NuxtLink"
    @open-search="emit('openSearch')"
    @open-cart="emit('openCart')"
  />
</template>
