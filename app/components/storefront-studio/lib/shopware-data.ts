import {
	getCategoryRoute,
	getMainImageUrl,
	getProductName,
	getProductUrl,
	getSmallestThumbnailUrl,
	getTranslatedProperty,
} from "@shopware/helpers";
import type { Schemas } from "#shopware";
import stockPhotoDb from "./stock-photos.json";

type StockPhoto = {
	id: string;
	categories: string[];
	aesthetics: string[];
	alt: string;
	verified?: boolean;
	avoidFor?: string[];
	brightness?: number;
	centerBrightness?: number;
	dominantColor?: string;
};
type StockPhotoDb = {
	params: { base: string; query: string };
	photos: StockPhoto[];
};
const stockPhotos = stockPhotoDb as StockPhotoDb;
const stockPhotoById = new Map<string, StockPhoto>(
	stockPhotos.photos.map((photo) => [photo.id, photo]),
);

export type StockPhotoMeta = {
	brightness: number;
	centerBrightness: number;
	dominantColor: string;
};

/**
 * Brightness metadata for a resolved Unsplash URL. Extracts the photo id from
 * the URL and returns the precomputed brightness fields from stock-photos.json.
 * Returns `null` when the URL is not a known stock photo — callers should
 * default to their current colour scheme in that case.
 */
export function stockPhotoMeta(url: string): StockPhotoMeta | null {
	if (typeof url !== "string") return null;
	const id = url.match(/photo-[a-zA-Z0-9-]+/)?.[0];
	if (!id) return null;
	const photo = stockPhotoById.get(id);
	if (
		!photo ||
		photo.centerBrightness === undefined ||
		photo.brightness === undefined
	)
		return null;
	return {
		brightness: photo.brightness,
		centerBrightness: photo.centerBrightness,
		dominantColor: photo.dominantColor ?? "#000000",
	};
}

/** Returns the imagery "mode" of a URL — `light` for a photo whose centre is
 *  bright (use dark text + light backdrop), `dark` for a dim centre (use light
 *  text + dark backdrop). When the URL isn't a known stock photo or the file
 *  is missing brightness data, returns `dark` so we default to the safe path
 *  (light text on a scrim, matching the current hero design). */
export function imageMode(url: string): "light" | "dark" {
	const meta = stockPhotoMeta(url);
	if (!meta) return "dark";
	return meta.centerBrightness >= 0.55 ? "light" : "dark";
}

/**
 * Pick a stable stock photo URL for the given seed. When a preferred category
 * is provided and matches at least one photo, draw from that pool; otherwise
 * fall back to the full catalogue. Different seeds reliably hash to different
 * photos so a row of collection cards reads as varied even when Shopware has
 * no media set on those categories.
 */
export function pickStockPhoto(
	seed: string,
	preferredCategory?: string,
): string {
	const photos = stockPhotos.photos;
	if (!photos || photos.length === 0) return "";
	let pool =
		preferredCategory && preferredCategory.length > 0
			? photos.filter(
					(photo) =>
						photo.categories.includes(preferredCategory) &&
						!photo.avoidFor?.includes(preferredCategory),
				)
			: photos;
	const usablePool = pool.filter((photo) => photo.verified !== false);
	if (usablePool.length > 0) pool = usablePool;
	if (pool.length === 0)
		pool = photos.filter((photo) => photo.verified !== false);
	if (pool.length === 0) pool = photos;
	const verifiedPool = pool.filter((photo) => photo.verified === true);
	if (verifiedPool.length > 0) pool = verifiedPool;
	if (preferredCategory) {
		const primaryCategoryPool = pool.filter(
			(photo) => photo.categories[0] === preferredCategory,
		);
		if (primaryCategoryPool.length > 0) pool = primaryCategoryPool;
	}
	const chosen = pool[stableHash(seed) % pool.length];
	if (!chosen) return "";
	return `${stockPhotos.params.base}${chosen.id}${stockPhotos.params.query}`;
}

function stableHash(value: string): number {
	let hash = 0;
	for (const char of value) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
	return hash;
}

/**
 * Best-effort mapping from a Shopware category name to a stock-photo category.
 * Returns undefined when no keyword matches — the caller then falls back to
 * the full catalogue, which is still better than an empty `<img>`.
 */
function inferStockCategoryFromName(name: string): string | undefined {
	const lowered = name.toLowerCase();
	const rules: Array<[RegExp, string]> = [
		[/light|lamp|sconce|pendant|chandelier/, "lighting"],
		[/furniture|chair|sofa|table|cabinet|shelf|desk/, "furniture"],
		[/decor|ornament|vase|frame/, "decor"],
		[/kitchen|cookware|cutlery|tablewar/, "kitchen"],
		[/bed|sheet|linen|pillow|duvet/, "bedding"],
		[/bath|towel|shower/, "bath"],
		[/plant|garden|botan/, "plants"],
		[/coffee|espresso|barista/, "coffee"],
		[/tea\b/, "tea"],
		[/wine|vintage|cellar/, "wine"],
		[/spirit|whisk|gin|rum|cocktail/, "spirits"],
		[/chocolate|cacao/, "chocolate"],
		[/bread|bakery|pastry/, "bakery"],
		[/food|cuisine|kitchen|culinar/, "food"],
		[/jewel|ring|necklace|earring|bracelet/, "jewelry"],
		[/watch/, "watches"],
		[/sneaker|trainer/, "sneakers"],
		[/boot/, "boots"],
		[/shoe|footwear|loafer/, "footwear"],
		[/jeans|denim/, "denim"],
		[/knit|sweater|jumper/, "knit"],
		[/coat|jacket|outerwear|parka/, "outerwear"],
		[/dress|skirt|blouse|women/, "apparel-women"],
		[/men\b|menswear|suit/, "apparel-men"],
		[/kid|child|baby|infant/, "apparel-kids"],
		[/accessor|bag|hat|scarf|belt/, "accessories"],
		[/skin|cream|serum|moistur/, "skincare"],
		[/makeup|cosmet|lipstick|mascara/, "makeup"],
		[/fragran|perfume|cologne/, "fragrance"],
		[/hair/, "haircare"],
		[/beauty/, "beauty"],
		[/candle/, "candles"],
		[/wellness|spa/, "wellness"],
		[/yoga|pilates/, "yoga"],
		[/cycle|bike/, "cycling"],
		[/hike|trail|trek/, "hiking"],
		[/swim/, "swimwear"],
		[/ski\b|snow/, "ski"],
		[/fitness|gym|workout|active/, "fitness"],
		[/outdoor|camp|adventure/, "outdoor"],
		[/audio|headphone|speaker|sound/, "audio"],
		[/camera|photo/, "photography"],
		[/electron|gadget|device/, "electronics"],
		[/book|read|literat/, "books"],
		[/station|pen|notebook|paper/, "stationery"],
		[/art|print|poster|painting/, "art"],
		[/toy|game|play/, "toys"],
		[/pet|dog|cat/, "pets"],
		[/auto|car|motor/, "automotive"],
		[/tool|hardware/, "tools"],
		[/apparel|cloth|fashion/, "apparel"],
	];
	for (const [pattern, category] of rules) {
		if (pattern.test(lowered)) return category;
	}
	return undefined;
}

export type LinkTarget = string | object;
export type DataSource = {
	kind?: string;
	collectionIds?: string[];
	collectionPaths?: string[];
	limit?: number;
};

type NamedEntity = {
	translated?: { name?: string | null; description?: string | null };
	name?: string | null;
};

type NavigationCategory = Parameters<typeof getCategoryRoute>[0] & {
	id?: string;
	seoUrls?: Array<{ seoPathInfo?: string | null }>;
	children?: unknown[];
	media?: Parameters<typeof getSmallestThumbnailUrl>[0];
	translated?: { name?: string | null; description?: string | null };
	name?: string | null;
};

export function translatedName(value: NamedEntity | undefined): string {
	return value?.translated?.name || value?.name || "";
}

export function productTitle(product: Schemas["Product"]): string {
	return getProductName({ product }) || translatedName(product);
}

export function productHref(product: Schemas["Product"]): string {
	return getProductUrl(product) || "/";
}

export function productImage(
	product: Schemas["Product"],
	fallback = "",
	preferredCategory?: string,
): string {
	const fromShopware = getMainImageUrl(product);
	if (fromShopware) return fromShopware;
	const name = productTitle(product);
	const inferred = preferredCategory ?? inferStockCategoryFromName(name);
	return (
		pickStockPhoto(
			product.id || product.productNumber || name || fallback,
			inferred,
		) || fallback
	);
}

export function productDescription(
	product: Schemas["Product"],
	fallback = "",
): string {
	return (
		product.translated?.description ||
		product.translated?.metaDescription ||
		product.description ||
		fallback
	);
}

export function productMeta(
	product: Schemas["Product"],
	fallback = "Shopware product",
): string {
	return (
		translatedName(product.manufacturer) ||
		translatedName(product.deliveryTime) ||
		(product.productNumber ? `No. ${product.productNumber}` : fallback)
	);
}

export function productAvailability(product: Schemas["Product"]): string {
	return product.available ? "In stock" : "Limited availability";
}

export function productPrice(
	product: Schemas["Product"] | null | undefined,
	getFormattedPrice: (price: number | undefined) => string,
): string {
	return getFormattedPrice(productPriceValue(product));
}

export function productPriceValue(
	product: Schemas["Product"] | null | undefined,
): number | undefined {
	const unitPrice = product?.calculatedPrice?.unitPrice;
	if (typeof unitPrice === "number" && Number.isFinite(unitPrice)) {
		return unitPrice;
	}
	const totalPrice = product?.calculatedPrice?.totalPrice;
	if (typeof totalPrice === "number" && Number.isFinite(totalPrice)) {
		return totalPrice;
	}
	return undefined;
}

export function productListPrice(
	product: Schemas["Product"],
	getFormattedPrice: (price: number | undefined) => string,
): string {
	const listPrice = (
		product.calculatedPrice?.listPrice as { price?: number } | null | undefined
	)?.price;
	return listPrice
		? getFormattedPrice(listPrice)
		: productPrice(product, getFormattedPrice);
}

type ProductWithReviews = Schemas["Product"] & {
	productReviews?: unknown;
	ratingAverage?: number | null;
	reviewCount?: number | null;
};

export function productRatingValue(
	product: Schemas["Product"] | null | undefined,
): number | null {
	const rating = (product as ProductWithReviews | null | undefined)
		?.ratingAverage;
	return typeof rating === "number" && Number.isFinite(rating)
		? Math.max(0, Math.min(5, rating))
		: null;
}

export function productReviewCountValue(
	product: Schemas["Product"] | null | undefined,
): number {
	const productWithReviews = product as ProductWithReviews | null | undefined;
	const reviews = productWithReviews?.productReviews;
	if (Array.isArray(reviews)) {
		return reviews.length;
	}
	const count = productWithReviews?.reviewCount;
	if (typeof count !== "number" || !Number.isFinite(count) || count <= 0) {
		return 0;
	}
	return Math.floor(count);
}

export function productRating(
	product: Schemas["Product"] | null | undefined,
): string {
	const rating = productRatingValue(product);
	return rating === null ? "" : rating.toFixed(1);
}

export function productRatingCount(
	product: Schemas["Product"] | null | undefined,
): string {
	const count = productReviewCountValue(product);
	if (count <= 0) return "";
	return `${count} ${count === 1 ? "review" : "reviews"}`;
}

export type ProductIntentSource = {
	rail?: string;
	title?: string;
	intro?: string;
	items?: Array<Record<string, unknown>>;
};

export function selectIntentMatchedProducts(
	products: Schemas["Product"][],
	source: ProductIntentSource,
): Schemas["Product"][] {
	if (!Array.isArray(products) || products.length === 0) return [];
	const terms = productIntentTerms(source);
	if (terms.length < 2) return products;
	const matchedProducts = products.filter(
		(product) => productIntentScore(product, terms) > 0,
	);
	return matchedProducts.length > 0 ? matchedProducts : products;
}

function productIntentTerms(source: ProductIntentSource): string[] {
	const textParts = [source.rail, source.title, source.intro];
	for (const item of source.items ?? []) {
		for (const [key, value] of Object.entries(item)) {
			if (/^(href|url|image|img|photo|thumb|thumbnail|price|cta)$/i.test(key)) {
				continue;
			}
			if (typeof value === "string") textParts.push(value);
			if (Array.isArray(value)) {
				for (const nested of value) {
					if (nested && typeof nested === "object") {
						for (const nestedValue of Object.values(
							nested as Record<string, unknown>,
						)) {
							if (typeof nestedValue === "string") textParts.push(nestedValue);
						}
					}
				}
			}
		}
	}
	const seen = new Set<string>();
	const terms: string[] = [];
	for (const token of tokenizeIntent(textParts.join(" "))) {
		if (seen.has(token)) continue;
		seen.add(token);
		terms.push(token);
	}
	return terms.slice(0, 40);
}

function productIntentScore(
	product: Schemas["Product"],
	terms: string[],
): number {
	const productTerms = new Set(tokenizeIntent(productSearchText(product)));
	let score = 0;
	for (const term of terms) {
		if (productTerms.has(term) || productTerms.has(`${term}s`)) {
			score++;
			continue;
		}
		if (term.endsWith("s") && productTerms.has(term.slice(0, -1))) score++;
	}
	return score;
}

function productSearchText(product: Schemas["Product"]): string {
	const parts = [
		productTitle(product),
		productDescription(product),
		productMeta(product, ""),
		product.productNumber,
	];
	for (const property of product.properties ?? []) {
		parts.push(getTranslatedProperty(property, "name") || property.name || "");
		if (property.group) {
			parts.push(getTranslatedProperty(property.group, "name") || "");
		}
	}
	const categories = (product as { categories?: Array<NamedEntity> })
		.categories;
	for (const category of categories ?? []) parts.push(translatedName(category));
	return parts
		.filter((part): part is string => typeof part === "string")
		.join(" ");
}

const INTENT_STOP_WORDS = new Set([
	"about",
	"access",
	"all",
	"and",
	"available",
	"best",
	"buy",
	"card",
	"collection",
	"current",
	"daily",
	"details",
	"edition",
	"featured",
	"fresh",
	"from",
	"item",
	"limited",
	"made",
	"new",
	"order",
	"piece",
	"pieces",
	"product",
	"read",
	"selected",
	"shop",
	"signature",
	"studio",
	"the",
	"this",
	"today",
	"view",
	"week",
]);

function tokenizeIntent(value: string): string[] {
	return value
		.toLowerCase()
		.replace(/&[a-z]+;/g, " ")
		.split(/[^a-z0-9]+/g)
		.filter(
			(token) =>
				token.length >= 3 &&
				!/^\d+$/.test(token) &&
				!INTENT_STOP_WORDS.has(token),
		);
}

export function categoryPath(
	category: Pick<NavigationCategory, "seoUrls">,
): string {
	const path = category.seoUrls?.[0]?.seoPathInfo;
	return path ? `/${path.replace(/^\/+/, "")}` : "";
}

export function matchesDataSource(
	category: Pick<NavigationCategory, "id" | "seoUrls">,
	dataSource: DataSource | undefined,
): boolean {
	if (!dataSource) return false;
	const ids = dataSource.collectionIds ?? [];
	const paths = dataSource.collectionPaths ?? [];
	if (ids.length === 0 && paths.length === 0) return true;
	const path = categoryPath(category);
	return (
		(category.id ? ids.includes(category.id) : false) || paths.includes(path)
	);
}

export function categoryTitle(category: NavigationCategory): string {
	return getTranslatedProperty(category, "name") || translatedName(category);
}

export function categoryDescription(
	category: NavigationCategory,
	fallback = "Collection",
): string {
	return category.translated?.description || fallback;
}

export function categoryHref(category: NavigationCategory): LinkTarget {
	return getCategoryRoute(category) || "/";
}

export function categoryImage(
	category: NavigationCategory,
	fallback: string,
): string {
	const fromShopware = getSmallestThumbnailUrl(category.media);
	if (fromShopware) return fromShopware;
	const name = categoryTitle(category);
	const seed = category.id || name || "category";
	return pickStockPhoto(seed, inferStockCategoryFromName(name)) || fallback;
}

export function filterNavigationCategories(
	categories: NavigationCategory[] | null | undefined,
	dataSource: DataSource | undefined,
	defaultLimit: number,
): NavigationCategory[] {
	if (!dataSource) return [];
	return (categories ?? [])
		.filter((category) => matchesDataSource(category, dataSource))
		.slice(0, dataSource.limit ?? defaultLimit);
}

export type CartDisplayItem = {
	id: string;
	title: string;
	href: string;
	image: string;
	quantity: number;
	unitPrice: string;
	totalPrice: string;
	variant: string;
};

const CART_IMAGE_FALLBACK =
	"https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80";

export function lineItemImage(
	item: Schemas["LineItem"],
	fallback = CART_IMAGE_FALLBACK,
): string {
	const cover = (
		item as { cover?: Parameters<typeof getSmallestThumbnailUrl>[0] }
	).cover;
	const fromShopware = cover ? getSmallestThumbnailUrl(cover) : "";
	if (fromShopware) return fromShopware;
	const title = lineItemTitle(item);
	return (
		pickStockPhoto(
			item.referencedId || title || fallback,
			inferStockCategoryFromName(title),
		) || fallback
	);
}

export function lineItemTitle(item: Schemas["LineItem"]): string {
	const payloadName = (
		item.payload as { productName?: string; name?: string } | undefined
	)?.productName;
	return item.label || payloadName || "Item";
}

export function lineItemVariant(item: Schemas["LineItem"]): string {
	const options = (
		item.payload as
			| { options?: Array<{ option?: string; group?: string }> }
			| undefined
	)?.options;
	if (!Array.isArray(options) || options.length === 0) return "";
	return options
		.map((opt) => opt.option || opt.group || "")
		.filter(Boolean)
		.join(" / ");
}

export function lineItemHref(item: Schemas["LineItem"]): string {
	const payload =
		(item.payload as
			| {
					pathInfo?: string;
					productNumber?: string;
					productPath?: string;
					productSeoUrl?: string;
					productUrl?: string;
					seoPathInfo?: string;
					seoUrl?: string;
			  }
			| undefined) ?? {};
	const payloadPath = [
		payload.seoPathInfo,
		payload.seoUrl,
		payload.productSeoUrl,
		payload.productUrl,
		payload.productPath,
		payload.pathInfo,
	]
		.map(normalizeLineItemPath)
		.find(Boolean);
	if (payloadPath) return payloadPath;
	if (item.referencedId) return `/detail/${item.referencedId}`;
	return payload.productNumber
		? `/search?search=${encodeURIComponent(payload.productNumber)}`
		: "/";
}

function normalizeLineItemPath(value: string | null | undefined): string {
	const trimmed = typeof value === "string" ? value.trim() : "";
	if (!trimmed) return "";
	try {
		const url = new URL(trimmed);
		return `${url.pathname}${url.search}` || "";
	} catch {
		return `/${trimmed.replace(/^\/+/, "")}`;
	}
}

export function mapCartItems(
	items: Schemas["LineItem"][] | undefined,
	formatPrice: (value: number | undefined) => string,
): CartDisplayItem[] {
	if (!Array.isArray(items)) return [];
	return items.map((item) => {
		const unit = item.price?.unitPrice ?? undefined;
		const total = item.price?.totalPrice ?? undefined;
		return {
			id: item.id ?? "",
			title: lineItemTitle(item),
			href: lineItemHref(item),
			image: lineItemImage(item),
			quantity: item.quantity ?? 1,
			unitPrice: formatPrice(unit),
			totalPrice: formatPrice(total),
			variant: lineItemVariant(item),
		};
	});
}

export function cartSubtotalPrice(
	cart: Schemas["Cart"] | null | undefined,
	subtotal: number | undefined,
	items: Schemas["LineItem"][] | undefined,
	formatPrice: (value: number | undefined) => string,
): string {
	return formatPrice(cartSubtotalValue(cart, subtotal, items));
}

function cartSubtotalValue(
	cart: Schemas["Cart"] | null | undefined,
	subtotal: number | undefined,
	items: Schemas["LineItem"][] | undefined,
): number | undefined {
	const positionPrice = cart?.price?.positionPrice;
	if (typeof positionPrice === "number" && Number.isFinite(positionPrice)) {
		return positionPrice;
	}
	if (typeof subtotal === "number" && Number.isFinite(subtotal)) {
		return subtotal;
	}
	const itemsTotal = cartItemsSubtotalValue(items);
	if (typeof itemsTotal === "number") return itemsTotal;
	const totalPrice = cart?.price?.totalPrice;
	if (typeof totalPrice === "number" && Number.isFinite(totalPrice)) {
		return totalPrice;
	}
	return undefined;
}

function cartItemsSubtotalValue(
	items: Schemas["LineItem"][] | undefined,
): number | undefined {
	if (!Array.isArray(items)) return undefined;
	return items.reduce((sum, item) => {
		const total = item.price?.totalPrice;
		return typeof total === "number" && Number.isFinite(total)
			? sum + total
			: sum;
	}, 0);
}
