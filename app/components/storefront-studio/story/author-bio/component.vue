<script setup lang="ts">
withDefaults(
	defineProps<{
		portrait?: string;
		portraitAlt?: string;
		caption?: string;
		rail?: string;
		name?: string;
		role?: string;
		bio?: string;
		lives?: string;
		trained?: string;
		current?: string;
		contact?: string;
	}>(),
	{
		portrait:
			"https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80",
		portraitAlt: "",
		caption: "Beata Marquet · in the workshop · March 26",
		rail: "About the author",
		name: "Beata Marquet",
		role: "— is the founder of Maison Marquet and the head of its small workshop in Antwerp.",
		bio: "She trained as a pattern-cutter in Florence, worked for ten years at a larger house in Paris, and opened the studio on the Kloosterstraat in 2019. She lives nearby with a daughter and a long history of stubbornness about cuffs.",
		lives: "Antwerp, Belgium.",
		trained: "Polimoda, Florence · with two years in a Como dyehouse.",
		current: "Writing a small book about wool, due 2027.",
		contact: "beata@maisonmarquet.be · Mondays only, please.",
	},
);
</script>

<template>
  <section class="sf-aub" data-kind="story/author-bio">
    <figure class="sf-aub__portrait">
      <img
        :src="portrait"
        :alt="portraitAlt"
        width="900"
        height="1200"
        loading="lazy"
        decoding="async"
      />
      <figcaption class="sf-aub__cap">{{ caption }}</figcaption>
    </figure>
    <div class="sf-aub__body">
      <span class="sf-aub__rail">{{ rail }}</span>
      <h2 class="sf-aub__name">{{ name }}</h2>
      <p class="sf-aub__role">{{ role }}</p>
      <p class="sf-aub__bio">{{ bio }}</p>
      <ul class="sf-aub__list">
        <li><span class="sf-aub__lh">Lives in</span><span>{{ lives }}</span></li>
        <li><span class="sf-aub__lh">Trained at</span><span>{{ trained }}</span></li>
        <li><span class="sf-aub__lh">Currently</span><span>{{ current }}</span></li>
      </ul>
      <p class="sf-aub__contact">{{ contact }}</p>
    </div>
  </section>
</template>
