<script setup lang="ts">
import { computed, ref, watch } from "vue";

const props = withDefaults(
	defineProps<{
		thumbs?: string[];
		moreLabel?: string;
		hero?: string;
		heroAlt?: string;
		captionNo?: string;
		captionName?: string;
		side?: string;
		sideAlt?: string;
		sideCap?: string;
	}>(),
	{
		thumbs: () => [
			"https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=240&q=70",
			"https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=240&q=70",
			"https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=240&q=70",
			"https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=240&q=70",
		],
		moreLabel: "+12 looks",
		hero:
			"https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1400&q=80",
		heroAlt: "Featured view",
		captionNo: "View 1 / 5",
		captionName: "Front, in natural light",
		side:
			"https://images.unsplash.com/photo-1556905200-279565513a2d?auto=format&fit=crop&w=900&q=80",
		sideAlt: "",
		sideCap: "Detail · the hand-finished sleeve",
	},
);

const activeIndex = ref(0);

watch(
	() => props.hero,
	() => {
		activeIndex.value = 0;
	},
);

const heroSrc = computed(() => {
	const fallback = props.hero;
	const thumb = props.thumbs[activeIndex.value];
	if (!thumb) return fallback;
	return thumb.replace(/w=\d+/, "w=1400");
});

const captionLabel = computed(() => `View ${activeIndex.value + 1} / ${props.thumbs.length}`);

function select(index: number) {
	if (index < 0 || index >= props.thumbs.length) return;
	activeIndex.value = index;
}

function prev() {
	select((activeIndex.value - 1 + props.thumbs.length) % props.thumbs.length);
}

function next() {
	select((activeIndex.value + 1) % props.thumbs.length);
}
</script>

<template>
  <section class="sf-pg" data-kind="product/product-gallery">
    <aside class="sf-pg__rail" aria-label="More views">
      <button
        v-for="(thumb, index) in thumbs"
        :key="`${thumb}-${index}`"
        type="button"
        class="sf-pg__thumb"
        :class="{ 'sf-pg__thumb--on': activeIndex === index }"
        @click="select(index)"
      >
        <img
          :src="thumb"
          alt=""
          width="240"
          height="300"
          loading="lazy"
          decoding="async"
        />
      </button>
      <button class="sf-pg__thumb sf-pg__thumb--ghost" type="button">
        <span class="sf-pg__more">{{ moreLabel }}</span>
      </button>
    </aside>

    <div class="sf-pg__stage">
      <img
        class="sf-pg__hero"
        :src="heroSrc"
        :alt="heroAlt"
        width="1400"
        height="1750"
        loading="eager"
        fetchpriority="high"
        decoding="async"
      />
      <span class="sf-pg__caption">
        <span class="sf-pg__caption-no">{{ captionLabel || captionNo }}</span>
        <span class="sf-pg__caption-name">{{ captionName }}</span>
      </span>
      <div class="sf-pg__zoom" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2M11 8v6M8 11h6"/></svg>
      </div>
      <button class="sf-pg__chev sf-pg__chev--prev" type="button" aria-label="Previous" @click="prev">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 6l-6 6 6 6"/></svg>
      </button>
      <button class="sf-pg__chev sf-pg__chev--next" type="button" aria-label="Next" @click="next">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 6l6 6-6 6"/></svg>
      </button>
    </div>

    <aside class="sf-pg__side">
      <img
        :src="side"
        :alt="sideAlt"
        width="900"
        height="1200"
        loading="lazy"
        decoding="async"
      />
      <span class="sf-pg__side-cap">{{ sideCap }}</span>
    </aside>
  </section>
</template>
