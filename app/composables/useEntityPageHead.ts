import {
	getCategoryImageUrl,
	getMainImageUrl,
	getTranslatedProperty,
	isLandingPage,
	isProduct,
} from "@shopware/helpers";
import type { ComputedRef, Ref } from "vue";
import type { Schemas } from "#shopware";

type PageEntity =
	| Schemas["Category"]
	| Schemas["LandingPage"]
	| Schemas["Product"];
type MetaEntry = {
	name: string;
	content: string;
};

function getEntityText(
	entity: PageEntity,
	field: "keywords" | "metaDescription" | "metaTitle" | "name",
) {
	const translatedValue = getTranslatedProperty(entity, field);
	if (typeof translatedValue === "string" && translatedValue.trim()) {
		return translatedValue.trim();
	}

	const rawValue = entity[field];
	return typeof rawValue === "string" ? rawValue.trim() : "";
}

function getEntityImage(entity: PageEntity) {
	if (isLandingPage(entity)) {
		return "";
	}

	if (isProduct(entity)) {
		return getMainImageUrl(entity as Schemas["Product"]) || "";
	}

	return getCategoryImageUrl(entity as Schemas["Category"]) || "";
}

export function useEntityPageHead(
	entity: Ref<PageEntity> | ComputedRef<PageEntity>,
	options?: {
		mainShopTitle?: string;
	},
): void {
	const resolvedEntity = computed(() => unref(entity));
	const pageTitle = computed(() => {
		const baseTitle =
			getEntityText(resolvedEntity.value, "metaTitle") ||
			getEntityText(resolvedEntity.value, "name");

		if (options?.mainShopTitle) {
			return `${baseTitle} | ${options.mainShopTitle}`;
		}

		return baseTitle;
	});

	const description = computed(() =>
		getEntityText(resolvedEntity.value, "metaDescription"),
	);
	const keywords = computed(() =>
		getEntityText(resolvedEntity.value, "keywords"),
	);
	const ogImage = computed(() => getEntityImage(resolvedEntity.value));
	const metaEntries = computed<MetaEntry[]>(() =>
		[
			description.value
				? {
						name: "description",
						content: description.value,
					}
				: null,
			keywords.value
				? {
						name: "keywords",
						content: keywords.value,
					}
				: null,
			{
				name: "og:title",
				content: pageTitle.value,
			},
			description.value
				? {
						name: "og:description",
						content: description.value,
					}
				: null,
			ogImage.value
				? {
						name: "og:image",
						content: ogImage.value,
					}
				: null,
			{
				name: "og:type",
				content: "website",
			},
			options?.mainShopTitle
				? {
						name: "og:site_name",
						content: options.mainShopTitle,
					}
				: null,
		].filter((entry): entry is MetaEntry => entry !== null),
	);

	useHead({
		title: pageTitle,
		meta: metaEntries,
	});
}
