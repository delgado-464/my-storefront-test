<script setup lang="ts">
import {
	getCategoryImageUrl,
	getCategoryRoute,
	getTranslatedProperty,
} from "@shopware/helpers";
import type { Schemas } from "#shopware";

const localePath = useLocalePath();
const { formatLink } = useInternationalization(localePath);
const { navigationElements } = useNavigation();
const { apiClient } = useShopwareContext();

const HOME_CACHE = { maxAge: 5 * 60 * 1000, staleMaxAge: 60 * 60 * 1000 };

const { data: homeProducts, status } = await useAsyncData(
	"homePageProducts",
	() =>
		swrCache(
			"home:featured-products",
			async () => {
				const response = await apiClient.invoke("searchPage post /search", {
					body: {
						limit: 8,
						order: "createdAt-desc",
						associations: {
							manufacturer: {},
							seoUrls: {},
							cover: {
								associations: {
									media: {},
								},
							},
						},
					},
				});
				return response.data;
			},
			HOME_CACHE,
		),
);

const featuredCategories = computed(() =>
	(navigationElements.value ?? [])
		.filter((category) => !category.externalLink)
		.slice(0, 4),
);
const featuredProducts = computed(
	() =>
		(homeProducts.value?.elements as Schemas["Product"][] | undefined) ?? [],
);
const featuredProductsTotal = computed(() => homeProducts.value?.total ?? 0);
const primaryCategory = computed(() => featuredCategories.value[0]);
const heroImage = computed(() =>
	primaryCategory.value ? getCategoryImageUrl(primaryCategory.value) || "" : "",
);
const isLoading = computed(() => status.value === "pending");
const highlightItems = computed(() => [
	{
		title: "01",
		label: "layout.home.highlights.curated",
	},
	{
		title: "02",
		label: "layout.home.highlights.shipping",
	},
	{
		title: "03",
		label: "layout.home.highlights.support",
	},
]);
</script>

<template>
  <div class="container mx-auto flex flex-col gap-10 px-6 pb-16 sm:px-0">
    <section class="grid gap-6 overflow-hidden rounded-[2rem] bg-[#e9dccd] p-6 shadow-[0_30px_80px_rgba(47,34,24,0.08)] lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
      <div class="flex flex-col justify-between gap-8">
        <div class="flex flex-col gap-5">
          <p class="text-xs uppercase tracking-[0.32em] text-[#6b5648]">
            {{ $t("layout.home.eyebrow") }}
          </p>
          <h1 class="max-w-3xl text-4xl font-semibold leading-tight text-[#2f2218] lg:text-6xl">
            {{ $t("layout.home.title") }}
          </h1>
          <p class="max-w-2xl text-base leading-7 text-[#5b493d] lg:text-lg">
            {{ $t("layout.home.description") }}
          </p>
          <div class="flex flex-wrap gap-3">
            <NuxtLink
              v-if="primaryCategory"
              :to="formatLink(getCategoryRoute(primaryCategory))"
              class="inline-flex items-center justify-center rounded-full bg-[#2f2218] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#f6f1ea] transition hover:bg-[#473428]"
            >
              {{ $t("layout.home.primaryCta") }}
            </NuxtLink>
            <NuxtLink
              :to="formatLink('/search')"
              class="inline-flex items-center justify-center rounded-full border border-[#2f2218]/15 px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#2f2218] transition hover:border-[#2f2218]"
            >
              {{ $t("layout.home.secondaryCta") }}
            </NuxtLink>
          </div>
        </div>

        <div class="grid gap-3 sm:grid-cols-3">
          <div
            v-for="item in highlightItems"
            :key="item.title"
            class="rounded-[1.5rem] bg-white/55 p-4 backdrop-blur"
          >
            <p class="text-xs uppercase tracking-[0.22em] text-[#8a7261]">
              {{ item.title }}
            </p>
            <p class="mt-2 text-sm font-medium leading-6 text-[#2f2218]">
              {{ $t(item.label) }}
            </p>
          </div>
        </div>
      </div>

      <div class="grid gap-4 lg:grid-rows-[minmax(0,1fr)_auto]">
        <div class="overflow-hidden rounded-[1.75rem] bg-[#d4c0ab]">
          <NuxtImg
            v-if="heroImage"
            :src="heroImage"
            :alt="primaryCategory ? getTranslatedProperty(primaryCategory, 'name') || '' : ''"
            class="h-full min-h-[22rem] w-full object-cover"
            fit="cover"
            sizes="(max-width: 1024px) 100vw, 42vw"
          />
          <div
            v-else
            class="flex h-full min-h-[22rem] flex-col justify-end bg-gradient-to-br from-[#d9c7b1] via-[#c7b49f] to-[#b59d89] p-6"
          >
            <p class="text-xs uppercase tracking-[0.3em] text-white/70">
              {{ $t("layout.home.eyebrow") }}
            </p>
            <p class="mt-4 max-w-sm text-2xl font-semibold leading-snug text-white">
              {{ $t("layout.home.imageFallback") }}
            </p>
          </div>
        </div>

        <div class="grid gap-4 rounded-[1.75rem] bg-[#2f2218] p-5 text-[#f6f1ea] sm:grid-cols-2">
          <div>
            <p class="text-xs uppercase tracking-[0.24em] text-white/55">
            {{ $t("layout.home.productsLabel") }}
          </p>
          <p class="mt-2 text-3xl font-semibold">
            {{ featuredProductsTotal || featuredProducts.length }}
          </p>
        </div>
          <div class="sm:text-right">
            <p class="text-xs uppercase tracking-[0.24em] text-white/55">
              {{ $t("layout.home.categoriesLabel") }}
            </p>
            <p class="mt-2 text-3xl font-semibold">
              {{ featuredCategories.length }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="rounded-[2rem] border border-[#2f2218]/10 bg-white/75 p-6 shadow-[0_18px_50px_rgba(47,34,24,0.06)] lg:p-8">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="text-xs uppercase tracking-[0.28em] text-[#8a7261]">
            {{ $t("layout.landing.featuredCategoriesLabel") }}
          </p>
          <h2 class="mt-2 text-2xl font-semibold text-[#2f2218] lg:text-3xl">
            {{ $t("layout.landing.featuredCategoriesTitle") }}
          </h2>
        </div>
        <NuxtLink
          v-if="primaryCategory"
          :to="formatLink(getCategoryRoute(primaryCategory))"
          class="text-sm font-semibold uppercase tracking-[0.18em] text-[#7a5c47]"
        >
          {{ $t("layout.landing.startShopping") }}
        </NuxtLink>
      </div>

      <div
        v-if="featuredCategories.length"
        class="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4"
      >
        <NuxtLink
          v-for="category in featuredCategories"
          :key="category.id"
          :to="formatLink(getCategoryRoute(category))"
          class="group overflow-hidden rounded-[1.5rem] bg-[#f3ece4]"
        >
          <div class="aspect-[4/3] overflow-hidden bg-[#e0d1c2]">
            <NuxtImg
              v-if="getCategoryImageUrl(category)"
              :src="getCategoryImageUrl(category) || ''"
              :alt="getTranslatedProperty(category, 'name') || category.name"
              class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              fit="cover"
            />
            <div
              v-else
              class="flex h-full items-center justify-center px-6 text-center text-sm text-[#6b5648]"
            >
              {{ $t("layout.catalog.imageFallback") }}
            </div>
          </div>
          <div class="flex items-center justify-between gap-4 px-5 py-5">
            <div>
              <h3 class="text-lg font-semibold text-[#2f2218]">
                {{ getTranslatedProperty(category, "name") }}
              </h3>
              <p class="mt-1 text-sm text-[#6b5648]">
                {{ $t("layout.landing.browseCategory") }}
              </p>
            </div>
            <span class="text-[#7a5c47] transition group-hover:translate-x-1">
              -&gt;
            </span>
          </div>
        </NuxtLink>
      </div>
      <div
        v-else
        class="mt-6 rounded-[1.5rem] border border-dashed border-[#2f2218]/15 bg-[#f8f3ed] px-6 py-14 text-center text-[#6b5648]"
      >
        {{ $t("layout.home.categoriesEmpty") }}
      </div>
    </section>

    <section class="flex flex-col gap-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="text-xs uppercase tracking-[0.28em] text-[#8a7261]">
            {{ $t("layout.catalog.collectionLabel") }}
          </p>
          <h2 class="mt-2 text-2xl font-semibold text-[#2f2218] lg:text-3xl">
            {{ $t("layout.home.productsTitle") }}
          </h2>
        </div>
        <NuxtLink
          :to="formatLink('/search')"
          class="text-sm font-semibold uppercase tracking-[0.18em] text-[#7a5c47]"
        >
          {{ $t("layout.catalog.browseAll") }}
        </NuxtLink>
      </div>

      <div
        v-if="isLoading && !featuredProducts.length"
        class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
      >
        <div
          v-for="placeholder in 8"
          :key="placeholder"
          class="aspect-[4/5] animate-pulse rounded-[2rem] bg-[#eaded0]"
        />
      </div>
      <div
        v-else-if="featuredProducts.length"
        class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
      >
        <ProductCard
          v-for="product in featuredProducts"
          :key="product.id"
          :product="product"
        />
      </div>
      <div
        v-else
        class="rounded-[2rem] border border-dashed border-[#2f2218]/15 bg-white/75 px-6 py-16 text-center text-[#6b5648]"
      >
        {{ $t("layout.home.productsEmpty") }}
      </div>
    </section>
  </div>
</template>
