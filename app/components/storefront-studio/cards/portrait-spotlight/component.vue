<script setup lang="ts">
type SpotlightItem = {
	href: string;
	image: string;
	eyebrow: string;
	name: string;
	price: string;
	cta: string;
};

const props = withDefaults(
	defineProps<{
		rail?: string;
		title?: string;
		intro?: string;
		items?: SpotlightItem[];
		linkComponent?: string | object;
	}>(),
	{
		rail: "Spotlight",
		title: "Six pieces, in focus",
		intro:
			"A small set of objects chosen for their making — not their season. Each photographed for what it does, not what it sells.",
		items: () => [
			{
				href: "#",
				image:
					"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=900",
				eyebrow: "Workshop Forte",
				name: "Studio Lamp",
				price: "€ 320",
				cta: "Read more →",
			},
			{
				href: "#",
				image:
					"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=900",
				eyebrow: "Atelier Norr",
				name: "Lounge Chair",
				price: "€ 1,180",
				cta: "Read more →",
			},
			{
				href: "#",
				image:
					"https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=900",
				eyebrow: "Studio Pendant",
				name: "Side Table",
				price: "€ 490",
				cta: "Read more →",
			},
		],
		linkComponent: "a",
	},
);

function linkAttrs(href: string) {
	return props.linkComponent === "a" ? { href } : { to: href };
}
</script>

<template>
  <section class="sf-psp" data-kind="cards/portrait-spotlight">
    <header class="sf-psp__head">
      <span class="sf-psp__rail">{{ rail }}</span>
      <h2 class="sf-psp__title">{{ title }}</h2>
      <p v-if="intro" class="sf-psp__intro">{{ intro }}</p>
    </header>

    <ul class="sf-psp__grid">
      <li v-for="item in items" :key="item.href" class="sf-psp__card">
        <component :is="linkComponent" class="sf-psp__art" v-bind="linkAttrs(item.href)">
          <img
            :src="item.image"
            :alt="item.name"
            width="900"
            height="1200"
            loading="lazy"
            decoding="async"
          />
        </component>
        <div class="sf-psp__body">
          <span class="sf-psp__eyebrow">{{ item.eyebrow }}</span>
          <h3 class="sf-psp__name">{{ item.name }}</h3>
          <div class="sf-psp__foot">
            <span class="sf-psp__price">{{ item.price }}</span>
            <component :is="linkComponent" class="sf-psp__cta" v-bind="linkAttrs(item.href)">
              {{ item.cta }}
            </component>
          </div>
        </div>
      </li>
    </ul>
  </section>
</template>
