<script setup lang="ts">
import {
	getBiggestThumbnailUrl,
	getProductName,
	getSmallestThumbnailUrl,
	getSrcSetForMedia,
} from "@shopware/helpers";
import type { Schemas } from "#shopware";

type ProductMedia = Schemas["ProductMedia"];

const props = defineProps<{
	product: Schemas["Product"];
}>();

const selectedMediaId = ref<string | null>(null);

const mediaItems = computed<ProductMedia[]>(() => {
	if (props.product.media?.length) {
		return props.product.media.filter((item): item is ProductMedia =>
			Boolean(item?.media),
		);
	}

	return props.product.cover?.media ? [props.product.cover] : [];
});

const selectedMedia = computed(
	() =>
		mediaItems.value.find((item) => item.id === selectedMediaId.value) ||
		mediaItems.value[0] ||
		null,
);

const productName = computed(
	() => getProductName({ product: props.product }) || props.product.name,
);

watch(
	() => props.product.id,
	() => {
		selectedMediaId.value = mediaItems.value[0]?.id ?? null;
	},
	{ immediate: true },
);
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="overflow-hidden rounded-3xl bg-surface-surface-container">
      <NuxtImg
        v-if="selectedMedia?.media"
        :src="getBiggestThumbnailUrl(selectedMedia.media) || selectedMedia.media.url"
        :srcset="getSrcSetForMedia(selectedMedia.media)"
        :alt="productName"
        class="h-full w-full object-cover"
        fit="cover"
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
      <div
        v-else
        class="flex aspect-square items-center justify-center text-sm text-surface-on-surface-variant"
      >
        {{ $t("layout.catalog.imageFallback") }}
      </div>
    </div>

    <div v-if="mediaItems.length > 1" class="grid grid-cols-4 gap-3 sm:grid-cols-5">
      <button
        v-for="mediaItem in mediaItems"
        :key="mediaItem.id"
        type="button"
        class="overflow-hidden rounded-2xl border bg-white transition"
        :class="
          mediaItem.id === selectedMediaId
            ? 'border-brand-primary shadow-sm'
            : 'border-outline-outline-variant hover:border-brand-primary'
        "
        @click="selectedMediaId = mediaItem.id"
      >
        <NuxtImg
          v-if="mediaItem.media"
          :src="getSmallestThumbnailUrl(mediaItem.media) || mediaItem.media.url"
          :alt="productName"
          class="aspect-square h-full w-full object-cover"
          fit="cover"
        />
      </button>
    </div>
  </div>
</template>
