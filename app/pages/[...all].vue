<script setup lang="ts">
import { pascalCase } from "scule";
import { computed, resolveComponent } from "vue";
import type { Ref } from "vue";
import { useNavigationContext, useNavigationSearch } from "#imports";
import type { Schemas } from "#shopware";

defineOptions({
	name: "PageResolver",
});

const { resolvePath } = useNavigationSearch();
const route = useRoute();
const { locale } = useI18n();

function normalizeResolvedPath(pathname: string, localeCode: string) {
	const normalized = pathname.replace(new RegExp(`^/${localeCode}`), "");
	return normalized || "/";
}

const routePath = normalizeResolvedPath(route.path, locale.value);

// Cache SEO URL resolutions for 5 min. Under parallel load (e.g. browser
// prefetching multiple category links) uncached /seo-url lookups against
// the demo Shopware store hit its rate limiter and return 429.
const SEO_CACHE = { maxAge: 5 * 60 * 1000, staleMaxAge: 60 * 60 * 1000 };

const { data: seoResult } = await useAsyncData(
	`seoResolve${routePath}`,
	async () => {
		// For client links if the history state contains seo url information we can omit the api call
		if (import.meta.client) {
			if (history.state?.routeName) {
				return {
					routeName: history.state?.routeName,
					foreignKey: history.state?.foreignKey,
				};
			}
		}
		return await swrCache(
			`seo:${routePath}`,
			async () => {
				const result = await resolvePath(routePath);
				if (result) return result;
				// Some Shopware stores (e.g. the public demo) persist category
				// seoPathInfo with a trailing slash. Retry with the alternate
				// variant before treating the route as unresolved.
				const alternate = routePath.endsWith("/")
					? routePath.slice(0, -1)
					: `${routePath}/`;
				if (alternate === routePath) return null;
				return await resolvePath(alternate);
			},
			{
				...SEO_CACHE,
				// Do not cache null / resolution failures — try again next request.
				shouldCache: (r) => !!r,
			},
		);
	},
);

if (!seoResult.value?.foreignKey) {
	console.error("[...all].vue:", `No data found in API for ${routePath}`);

	throw createError({
		statusCode: 404,
		statusMessage: `No data fetched from API for ${routePath}`,
	});
}

const { routeName, foreignKey } = useNavigationContext(
	seoResult as Ref<Schemas["SeoUrl"]>,
);

const componentName = computed(() =>
	routeName.value ? pascalCase(routeName.value) : null,
);

const resolvedPageComponent = computed(() => {
	if (!componentName.value) {
		return null;
	}

	const component = resolveComponent(componentName.value);
	return component === componentName.value ? null : component;
});
</script>

<template>
  <component
    :is="resolvedPageComponent"
    v-if="resolvedPageComponent"
    :navigation-id="foreignKey"
  />
  <div v-else-if="componentName">
    {{ `Problem resolving component: ${componentName}` }}
  </div>
  <div v-else>No component found</div>
</template>
