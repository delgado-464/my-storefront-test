<script setup lang="ts">
import { computed } from "vue";

type LinkTarget = string | object;
type FooterLink = string | { label?: string; href?: LinkTarget };

type FooterCol = {
	label: string;
	items: FooterLink[];
};

const defaultCols: FooterCol[] = [
	{
		label: "Atelier",
		items: ["About the studio", "Manifesto", "Journal", "Stores", "Stockists"],
	},
	{
		label: "Service",
		items: ["Shipping", "Returns", "Forever repair", "Size guide", "FAQ"],
	},
	{
		label: "Society",
		items: ["Instagram", "Are.na", "Spotify", "Soundcloud", "Newsletter"],
	},
];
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
		linkComponent?: string | object;
	}>(),
	{
		brand: "Atelier Aalto",
		brandLine:
			"Six garments, twice a year. Made one workshop at a time, in Antwerp.",
		email: "studio@atelier-aalto.be",
		address: "Vlaeykensgang 7, B-2000 Antwerp",
		subHeading: "A short letter",
		subBody: "Restocks and the occasional studio note. Four times a year.",
		subPlaceholder: "you@somewhere",
		subFine: "No marketing. Unsubscribe in one click.",
		bigWord: "atelier · aalto",
		copyright: `© Atelier Aalto ${new Date().getFullYear()} · Antwerp · B-2000`,
		legal: () => ["Imprint", "Privacy", "Cookies", "Accessibility"],
		linkComponent: "a",
	},
);

const visibleCols = computed<FooterCol[]>(() => {
	const fallback = defaultCols[0];
	if (!fallback) return [];

	return (props.cols ?? defaultCols).map((col, index) => ({
		...(defaultCols[index] ?? fallback),
		...col,
		items: col.items ?? (defaultCols[index] ?? fallback).items,
	}));
});

function linkAttrs(href: LinkTarget) {
	return props.linkComponent === "a" ? { href } : { to: href };
}

function linkLabel(link: FooterLink, index: number) {
	if (typeof link === "string") return link;
	return link.label || `Link ${index + 1}`;
}

function linkHref(link: FooterLink, index: number) {
	if (typeof link !== "string" && link.href) return link.href;
	return pathFromLabel(linkLabel(link, index));
}

const explicitLabelHrefs: Record<string, string> = {
	about: "/about",
	accessibility: "/about",
	bags: "/collections",
	collections: "/collections",
	contact: "/about",
	cookies: "/about",
	craft: "/about",
	craftspeople: "/about",
	faq: "/about",
	home: "/",
	imprint: "/about",
	instagram: "/about",
	journal: "/about",
	lighting: "/collections",
	"lighting guide": "/collections",
	manifesto: "/about",
	materials: "/about",
	newsletter: "/about",
	"our story": "/about",
	press: "/about",
	privacy: "/about",
	repair: "/about",
	repairs: "/about",
	returns: "/about",
	"room stories": "/about",
	shipping: "/about",
	shop: "/collections",
	stockists: "/about",
	stores: "/about",
	stories: "/about",
	studio: "/about",
	terms: "/about",
	"trade program": "/about",
};

function pathFromLabel(label: string) {
	const normalized = label.trim().toLowerCase();
	if (explicitLabelHrefs[normalized]) return explicitLabelHrefs[normalized];
	return "/";
}
</script>

<template>
  <footer class="sf-mg" data-kind="footers/mega-footer">
    <div class="sf-mg__top">
      <div class="sf-mg__brand">
        <span class="sf-mg__brand-name">{{ brand }}</span>
        <p class="sf-mg__brand-p">{{ brandLine }}</p>
        <div class="sf-mg__contact">
          <a :href="`mailto:${email}`" class="sf-mg__contact-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M21 4H3v16h18V4z"/><path d="m3 7 9 7 9-7"/></svg>
            <span>{{ email }}</span>
          </a>
          <a href="#" class="sf-mg__contact-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M12 21s-7-5-7-11a7 7 0 0 1 14 0c0 6-7 11-7 11z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>{{ address }}</span>
          </a>
        </div>
      </div>

      <div v-for="(col, colIndex) in visibleCols.slice(0, 3)" :key="`${col.label}-${colIndex}`" class="sf-mg__col">
        <h4 class="sf-mg__h">{{ col.label }}</h4>
        <ul>
          <li v-for="(item, index) in col.items.slice(0, 5)" :key="`${linkLabel(item, index)}-${index}`">
            <component :is="linkComponent" v-bind="linkAttrs(linkHref(item, index))">{{ linkLabel(item, index) }}</component>
          </li>
        </ul>
      </div>

      <div class="sf-mg__sub">
        <h4 class="sf-mg__h">{{ subHeading }}</h4>
        <p class="sf-mg__sub-p">{{ subBody }}</p>
        <form class="sf-mg__form" @submit.prevent>
          <input type="email" class="sf-mg__input" :placeholder="subPlaceholder" />
          <button type="submit" class="sf-mg__send" aria-label="Subscribe">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </button>
        </form>
        <p class="sf-mg__sub-fine">{{ subFine }}</p>
      </div>
    </div>

    <div class="sf-mg__big" aria-hidden="true">{{ bigWord }}</div>

    <div class="sf-mg__base">
      <span class="sf-mg__copy">{{ copyright }}</span>
      <ul class="sf-mg__legal">
        <li v-for="(item, index) in legal.slice(0, 4)" :key="`${item}-${index}`">
          <component :is="linkComponent" v-bind="linkAttrs(pathFromLabel(item))">{{ item }}</component>
        </li>
      </ul>
    </div>
  </footer>
</template>
