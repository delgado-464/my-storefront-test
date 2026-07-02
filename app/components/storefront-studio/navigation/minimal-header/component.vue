<script setup lang="ts">
type LinkTarget = string | object;
type NavLink = string | { label?: string; href?: LinkTarget };

const props = withDefaults(
	defineProps<{
		links?: NavLink[];
		brand?: string;
		est?: string;
		bagCount?: string | number;
		linkComponent?: string | object;
	}>(),
	{
		links: () => ["Shop", "Lookbook", "Journal"],
		brand: "Atelier Aalto",
		est: "Est. 2017",
		bagCount: "2",
		linkComponent: "a",
	},
);

const emit = defineEmits<{
	openSearch: [];
	openCart: [];
}>();

const explicitLabelHrefs: Record<string, string> = {
	account: "/account",
	bag: "/checkout/cart",
	cart: "/checkout/cart",
	collections: "/collections",
	contact: "/about",
	craft: "/about",
	craftspeople: "/about",
	guides: "/collections",
	home: "/",
	journal: "/about",
	lighting: "/collections",
	"lighting guide": "/collections",
	lookbook: "/collections",
	materials: "/about",
	mirrors: "/collections",
	"our story": "/about",
	repairs: "/about",
	"room stories": "/about",
	search: "/search",
	shop: "/collections",
	"side tables": "/collections",
	stories: "/about",
	studio: "/about",
	tables: "/collections",
	"trade program": "/about",
	workshop: "/about",
	workshops: "/about",
};

function navLabel(link: NavLink, index: number) {
	if (typeof link === "string") return link;
	return link.label || `Link ${index + 1}`;
}

function navHref(link: NavLink, index: number) {
	if (typeof link !== "string" && link.href) return link.href;
	const label = navLabel(link, index);
	return pathFromLabel(label);
}

function linkAttrs(href: LinkTarget) {
	return props.linkComponent === "a" ? { href } : { to: href };
}

function pathFromLabel(label: string) {
	const normalized = label.trim().toLowerCase();
	if (explicitLabelHrefs[normalized]) return explicitLabelHrefs[normalized];
	return "/";
}

function handleSearchClick() {
	emit("openSearch");
}

function handleCartClick() {
	emit("openCart");
}
</script>

<template>
  <header class="sf-mh2" data-kind="navigation/minimal-header">
    <button type="button" class="sf-mh2__burger" aria-label="Open menu">
      <span></span><span></span>
    </button>
    <nav class="sf-mh2__nav sf-mh2__nav--left" aria-label="Primary">
      <component
        :is="linkComponent"
        v-for="(link, index) in links.slice(0, 3)"
        :key="`${navLabel(link, index)}-${index}`"
        class="sf-mh2__link"
        v-bind="linkAttrs(navHref(link, index))"
      >
        {{ navLabel(link, index) }}
      </component>
    </nav>

    <component :is="linkComponent" class="sf-mh2__brand" v-bind="linkAttrs('/')">
      <span class="sf-mh2__brand-name">{{ brand }}</span>
      <span class="sf-mh2__brand-mark" aria-hidden="true">/</span>
      <span class="sf-mh2__brand-est">{{ est }}</span>
    </component>

    <nav class="sf-mh2__nav sf-mh2__nav--right" aria-label="Account">
      <button type="button" class="sf-mh2__icon" aria-label="Search" @click="handleSearchClick">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>
      </button>
      <component :is="linkComponent" class="sf-mh2__icon" aria-label="Account" v-bind="linkAttrs('/account')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6"/></svg>
      </component>
      <button type="button" class="sf-mh2__bag" aria-label="Bag" @click="handleCartClick">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>
        <span class="sf-mh2__bag-count">{{ bagCount }}</span>
      </button>
    </nav>
  </header>
</template>
