<script setup lang="ts">
import { getLanguageName } from "@shopware/helpers";
import { normalizeLanguageRedirectUrl } from "../utils/normalizeLanguageRedirectUrl";

// SSR cache lifetimes: serve fresh for 5 min, keep serving stale while
// revalidating in the background for up to an hour. This protects against
// upstream rate limiters (the public demo store returns HTTP 429 under
// parallel SSR renders) and prevents thundering-herd refetches at expiry.
// Empty arrays are cached too — the demo store legitimately returns 204
// No Content for footer-navigation, and negative-caching failed fetches
// for a few minutes is better than retrying every request into a limiter.
const NAV_CACHE = { maxAge: 5 * 60 * 1000, staleMaxAge: 60 * 60 * 1000 };

const { loadNavigationElements } = useNavigation();
const { data } = useAsyncData("mainNavigation", () =>
	swrCache(
		"nav:main:depth2",
		() => loadNavigationElements({ depth: 2 }),
		NAV_CACHE,
	),
);

const { languages, changeLanguage, replaceToDevStorefront } =
	useInternationalization();
const { languageIdChain } = useSessionContext();
const { availableLocales, defaultLocale } = useI18n();
provide("swNavigation-main-navigation", data);

const currentLanguageLabel = computed(() => {
	const currentLanguage = languages.value?.find(
		(language) => language.id === languageIdChain.value,
	);
	return currentLanguage ? getLanguageName(currentLanguage) : "";
});

const languagesList = computed(
	() =>
		languages.value?.map((language) => {
			return {
				id: language.id,
				label: getLanguageName(language),
			};
		}) ?? [],
);

async function onChangeHandler(id: string) {
	const data = await changeLanguage(id);

	if (data.redirectUrl) {
		window.location.replace(
			normalizeLanguageRedirectUrl(replaceToDevStorefront(data.redirectUrl), {
				availableLocales,
				defaultLocale,
			}),
		);
	} else {
		window.location.reload();
	}
}

const { loadNavigationElements: loadFooterNavigationElements } = useNavigation({
	type: "footer-navigation",
});
const { data: footerData } = useAsyncData("mainFooterNavigation", () =>
	swrCache(
		"nav:footer:depth1",
		() => loadFooterNavigationElements({ depth: 1 }),
		NAV_CACHE,
	),
);
provide("swNavigation-footer-navigation", footerData);
</script>
<template>
  <div class="relative flex min-h-screen flex-col overflow-hidden bg-[var(--sf-color-bg)] text-[var(--sf-color-fg)]">
    <header class="relative z-30">
      <LayoutMetaNavigation
        v-if="languagesList.length > 1"
        class="border-b border-black/5 px-6 sm:px-0"
        :current-language-label="currentLanguageLabel"
        :languages="languagesList"
        @onLanguageChangeHandler="onChangeHandler"
      />
      <LayoutHeader />
    </header>
    <main
      class="relative z-10 flex-1 pb-12"
      :aria-label="$t('layout.ariaLabels.mainContent')"
    >
      <LayoutNotifications />
      <slot />
    </main>
    <LayoutFooter />
  </div>
</template>
