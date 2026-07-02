<script setup lang="ts">
import { getCategoryRoute, getTranslatedProperty } from "@shopware/helpers";
import { computed, resolveComponent } from "vue";
import MegaFooter from "./component.vue";

type LinkTarget = string | object;
type FooterLink = string | { label?: string; href?: LinkTarget };

type FooterCol = {
	label: string;
	items: FooterLink[];
};
const props = withDefaults(
	defineProps<{
		brand?: string;
		brandLine?: string;
		email?: string;
		address?: string;
		cols?: Partial<FooterCol>[];
		subHeading?: string;
		subBody?: string;
		subPlaceholder?: string;
		subFine?: string;
		bigWord?: string;
		copyright?: string;
		legal?: string[];
	}>(),
	{
		brand: "Atelier Aalto",
		brandLine:
			"Six garments, twice a year. Made one workshop at a time, in Antwerp.",
		email: "studio@atelier-aalto.be",
		address: "Vlaeykensgang 7, B-2000 Antwerp",
		cols: () => [
			{
				label: "Atelier",
				items: [
					"About the studio",
					"Manifesto",
					"Journal",
					"Stores",
					"Stockists",
				],
			},
			{
				label: "Service",
				items: ["Shipping", "Returns", "Forever repair", "Size guide", "FAQ"],
			},
			{
				label: "Society",
				items: ["Instagram", "Are.na", "Spotify", "Soundcloud", "Newsletter"],
			},
		],
		subHeading: "A short letter",
		subBody: "Restocks and the occasional studio note. Four times a year.",
		subPlaceholder: "you@somewhere",
		subFine: "No marketing. Unsubscribe in one click.",
		bigWord: "atelier · aalto",
		copyright: `© Atelier Aalto ${new Date().getFullYear()} · Antwerp · B-2000`,
		legal: () => ["Imprint", "Privacy", "Cookies", "Accessibility"],
	},
);

const { navigationElements } = useNavigation({ type: "footer-navigation" });
const { navigationElements: mainNavigationElements } = useNavigation({
	type: "main-navigation",
});

const merchantCols = computed<FooterCol[]>(() =>
	(navigationElements.value ?? [])
		.map((item) => {
			const label = getTranslatedProperty(item, "name");
			const children = item.children?.length ? item.children : [item];
			return {
				label,
				items: children
					.map((child) => ({
						label: getTranslatedProperty(child, "name"),
						href: getCategoryRoute(child),
					}))
					.filter((link) => link.label && link.href)
					.slice(0, 5),
			};
		})
		.filter((col) => col.label && col.items.length > 0)
		.slice(0, 3),
);

const mainCols = computed<FooterCol[]>(() =>
	(mainNavigationElements.value ?? [])
		.map((item) => {
			const label = getTranslatedProperty(item, "name");
			const children = item.children?.length ? item.children : [item];
			return {
				label,
				items: children
					.map((child) => ({
						label: getTranslatedProperty(child, "name"),
						href: getCategoryRoute(child),
					}))
					.filter((link) => link.label && link.href)
					.slice(0, 5),
			};
		})
		.filter((col) => col.label && col.items.length > 0)
		.slice(0, 3),
);

const visibleCols = computed(() =>
	merchantCols.value.length
		? merchantCols.value
		: mainCols.value.length
			? mainCols.value
			: [],
);
const NuxtLink = resolveComponent("NuxtLink");
</script>

<template>
  <MegaFooter
    :brand="brand"
    :brand-line="brandLine"
    :email="email"
    :address="address"
    :cols="visibleCols"
    :sub-heading="subHeading"
    :sub-body="subBody"
    :sub-placeholder="subPlaceholder"
    :sub-fine="subFine"
    :big-word="bigWord"
    :copyright="copyright"
    :legal="legal"
    :link-component="NuxtLink"
  />
</template>
