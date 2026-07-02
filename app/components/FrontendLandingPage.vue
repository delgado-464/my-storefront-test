<script setup lang="ts">
import {
	getCategoryImageUrl,
	getCategoryRoute,
	getTranslatedProperty,
} from "@shopware/helpers";
import type { Ref } from "vue";
import { useEntityPageHead, useLandingSearch } from "#imports";
import type { Schemas } from "#shopware";

const props = defineProps<{
	navigationId: string;
}>();

const { search } = useLandingSearch();
const { navigationElements } = useNavigation();
const localePath = useLocalePath();
const { formatLink } = useInternationalization(localePath);

const { data: landingResponse, error } = await useAsyncData(
	`landingPage${props.navigationId}`,
	async () => {
		return await search(props.navigationId);
	},
);

if (!landingResponse?.value) {
	console.error("[FrontendLandingPage.vue]", error.value?.message);
	throw createError({
		statusCode: 500,
		message: error.value?.message,
	});
}

const landingPage = landingResponse as Ref<Schemas["LandingPage"]>;
useEntityPageHead(landingPage, {
	mainShopTitle: "Shopware Frontends Demo Store",
});

function getCustomFieldString(
	record: Schemas["LandingPage"]["customFields"] | undefined,
	keys: string[],
) {
	const customFields = record as Record<string, unknown> | undefined;

	for (const key of keys) {
		const value = customFields?.[key];
		if (typeof value === "string" && value.trim()) {
			return value.trim();
		}
	}

	return "";
}

function getCustomFieldUrl(
	record: Schemas["LandingPage"]["customFields"] | undefined,
	keys: string[],
) {
	const value = getCustomFieldString(record, keys);
	if (!value) {
		return "";
	}

	return value.startsWith("http") || value.startsWith("/") ? value : "";
}

const landingEyebrow = computed(() => {
	const customValue = getCustomFieldString(landingPage.value.customFields, [
		"eyebrow",
		"kicker",
		"label",
	]);
	if (customValue) {
		return customValue;
	}

	const metaTitle = getTranslatedProperty(landingPage.value, "metaTitle");
	if (
		typeof metaTitle === "string" &&
		metaTitle.trim() &&
		metaTitle.trim() !== landingPage.value.name
	) {
		return metaTitle.trim();
	}

	return "";
});
const landingIntro = computed(() => {
	const customValue = getCustomFieldString(landingPage.value.customFields, [
		"intro",
		"subtitle",
		"summary",
	]);
	if (customValue) {
		return customValue;
	}

	const description = getTranslatedProperty(
		landingPage.value,
		"metaDescription",
	);
	return typeof description === "string" ? description : "";
});
const landingBody = computed(() =>
	getCustomFieldString(landingPage.value.customFields, [
		"body",
		"content",
		"longDescription",
	]),
);
const heroImage = computed(() =>
	getCustomFieldUrl(landingPage.value.customFields, [
		"heroImageUrl",
		"imageUrl",
		"heroImage",
		"image",
	]),
);
const primaryCtaLabel = computed(
	() =>
		getCustomFieldString(landingPage.value.customFields, [
			"ctaLabel",
			"buttonLabel",
		]) || "",
);
const primaryCtaHref = computed(
	() =>
		getCustomFieldUrl(landingPage.value.customFields, [
			"ctaHref",
			"ctaLink",
			"buttonHref",
			"buttonLink",
		]) || "",
);
const featuredCategories = computed(
	() => navigationElements.value?.slice(0, 4) ?? [],
);
</script>

<template>
  <div class="container mx-auto flex flex-col gap-10 px-6 pb-14 sm:px-0">
    <section class="grid gap-8 overflow-hidden rounded-[2rem] bg-[#e9dccd] px-8 py-10 text-[#2f2218] shadow-[0_28px_70px_rgba(47,34,24,0.08)] lg:grid-cols-[1fr_0.85fr] lg:px-12 lg:py-14">
      <div class="flex flex-col justify-center gap-5">
        <p
          v-if="landingEyebrow"
          class="text-xs uppercase tracking-[0.3em] text-[#8a7261]"
        >
          {{ landingEyebrow }}
        </p>
        <h1 class="max-w-3xl text-4xl font-semibold leading-tight lg:text-5xl">
          {{ landingPage.name }}
        </h1>
        <p
          v-if="landingIntro"
          class="max-w-2xl text-base leading-7 text-[#5b493d]"
        >
          {{ landingIntro }}
        </p>
        <div class="flex flex-wrap gap-3">
          <NuxtLink
            v-if="primaryCtaHref"
            :to="primaryCtaHref"
            class="inline-flex items-center justify-center rounded-full bg-[#2f2218] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#f6f1ea]"
          >
            {{ primaryCtaLabel || $t("layout.landing.exploreCatalog") }}
          </NuxtLink>
          <NuxtLink
            v-else-if="featuredCategories[0]"
            :to="formatLink(getCategoryRoute(featuredCategories[0]))"
            class="inline-flex items-center justify-center rounded-full bg-[#2f2218] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#f6f1ea]"
          >
            {{ $t("layout.landing.exploreCatalog") }}
          </NuxtLink>
        </div>
      </div>

      <div class="overflow-hidden rounded-[1.75rem] bg-white/40">
        <NuxtImg
          v-if="heroImage"
          :src="heroImage"
          :alt="landingPage.name"
          class="h-full min-h-[18rem] w-full object-cover"
          fit="cover"
          sizes="(max-width: 1024px) 100vw, 40vw"
        />
        <div
          v-else
          class="flex h-full min-h-[18rem] flex-col justify-end gap-4 bg-gradient-to-br from-[#d9c7b1] via-[#ccb8a2] to-[#b49b87] p-8"
        >
          <p class="text-sm uppercase tracking-[0.24em] text-white/70">
            {{ $t("layout.landing.editorialLabel") }}
          </p>
          <p class="max-w-md text-lg leading-8 text-white">
            {{ landingIntro || $t("layout.landing.editorialFallback") }}
          </p>
        </div>
      </div>
    </section>

    <section
      v-if="landingBody"
      class="rounded-[2rem] border border-[#2f2218]/10 bg-white/85 p-6 shadow-[0_18px_50px_rgba(47,34,24,0.06)] lg:p-8"
    >
      <SharedHtmlContent :content="landingBody" class="text-[#5b493d]" />
    </section>

    <section
      v-if="featuredCategories.length"
      class="rounded-[2rem] border border-[#2f2218]/10 bg-white/85 p-6 shadow-[0_18px_50px_rgba(47,34,24,0.06)] lg:p-8"
    >
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="text-xs uppercase tracking-[0.24em] text-[#8a7261]">
            {{ $t("layout.landing.featuredCategoriesLabel") }}
          </p>
          <h2 class="mt-2 text-2xl font-semibold text-[#2f2218]">
            {{ $t("layout.landing.featuredCategoriesTitle") }}
          </h2>
        </div>
        <NuxtLink
          v-if="featuredCategories[0]"
          :to="formatLink(getCategoryRoute(featuredCategories[0]))"
          class="text-sm font-semibold uppercase tracking-[0.18em] text-[#7a5c47]"
        >
          {{ $t("layout.landing.startShopping") }}
        </NuxtLink>
      </div>

      <div class="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <NuxtLink
          v-for="category in featuredCategories"
          :key="category.id"
          :to="formatLink(getCategoryRoute(category))"
          class="group overflow-hidden rounded-[1.5rem] bg-[#f3ece4]"
        >
          <div class="aspect-[4/3] overflow-hidden bg-white">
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
            <span class="text-[#7a5c47] transition group-hover:translate-x-1">-&gt;</span>
          </div>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
