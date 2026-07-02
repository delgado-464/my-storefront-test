<script setup lang="ts">
type QuietGridItem = {
	href: string;
	image: string;
	name: string;
	price: string;
};

const props = withDefaults(
	defineProps<{
		rail?: string;
		title?: string;
		items?: QuietGridItem[];
		linkComponent?: string | object;
	}>(),
	{
		rail: "All pieces",
		title: "The collection",
		items: () => [
			{
				href: "#",
				image:
					"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=900",
				name: "Studio Lamp",
				price: "€ 320",
			},
			{
				href: "#",
				image:
					"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=900",
				name: "Lounge Chair",
				price: "€ 1,180",
			},
			{
				href: "#",
				image:
					"https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=900",
				name: "Side Table",
				price: "€ 490",
			},
			{
				href: "#",
				image:
					"https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=900",
				name: "Floor Mirror",
				price: "€ 760",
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
  <section class="sf-qg" data-kind="cards/quiet-grid">
    <header class="sf-qg__head">
      <span class="sf-qg__rail">{{ rail }}</span>
      <h2 class="sf-qg__title">{{ title }}</h2>
    </header>

    <ul class="sf-qg__grid">
      <li v-for="item in items" :key="item.href" class="sf-qg__card">
        <component :is="linkComponent" class="sf-qg__art" v-bind="linkAttrs(item.href)">
          <img
            :src="item.image"
            :alt="item.name"
            width="900"
            height="900"
            loading="lazy"
            decoding="async"
          />
        </component>
        <component :is="linkComponent" class="sf-qg__body" v-bind="linkAttrs(item.href)">
          <span class="sf-qg__name">{{ item.name }}</span>
          <span class="sf-qg__price">{{ item.price }}</span>
        </component>
      </li>
    </ul>
  </section>
</template>
