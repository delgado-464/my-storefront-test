import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const projectRoot = dirname(scriptDirectory);
const publicDirectory = join(projectRoot, "public");
const metadataPath = join(publicDirectory, "storefront-llms.json");
const llmsPath = join(publicDirectory, "llms.txt");
const llmsFullPath = join(publicDirectory, "llms-full.txt");

const REQUEST_TIMEOUT_MS = 8000;

const configuredEndpoint = process.env.NUXT_PUBLIC_SHOPWARE_ENDPOINT?.trim();
const configuredAccessToken =
	process.env.NUXT_PUBLIC_SHOPWARE_ACCESS_TOKEN?.trim();
const hasStoreApiConfig = Boolean(configuredEndpoint && configuredAccessToken);
const endpoint = hasStoreApiConfig ? normalizeEndpoint(configuredEndpoint) : "";
const accessToken = hasStoreApiConfig ? configuredAccessToken : "";

await mkdir(publicDirectory, { recursive: true });

const metadata = await readMetadata();
const canonicalBaseUrl = normalizeCanonicalBaseUrl(
	process.env.NUXT_PUBLIC_STOREFRONT_CANONICAL_URL ||
		metadata.canonicalUrl ||
		process.env.NUXT_PUBLIC_SHOPWARE_DEV_STOREFRONT_URL ||
		"",
);

const { categories, products } = hasStoreApiConfig
	? await loadCatalogSnapshot()
	: { categories: [], products: [] };
const generatedAt = new Date().toISOString();

const llms = buildLlmsTxt({
	metadata,
	categories,
	products,
	canonicalBaseUrl,
	generatedAt,
});
const llmsFull = buildLlmsFullTxt({
	metadata,
	categories,
	products,
	canonicalBaseUrl,
	generatedAt,
	endpoint,
	accessToken,
});

await Promise.all([
	writeFile(llmsPath, `${llms}\n`, "utf8"),
	writeFile(llmsFullPath, `${llmsFull}\n`, "utf8"),
]);

console.log(
	`[generate-llms-files] Wrote public/llms.txt and public/llms-full.txt for ${metadata.brandName}.`,
);

async function readMetadata() {
	try {
		const parsed = JSON.parse(await readFile(metadataPath, "utf8"));
		return normalizeMetadata(parsed);
	} catch {
		return normalizeMetadata({});
	}
}

function normalizeMetadata(value) {
	const brandName =
		cleanText(value.brandName) || "Generated Shopware Storefront";
	const description =
		cleanText(value.description) ||
		"A Shopware composable storefront with live catalog and checkout flows.";

	return {
		brandName,
		description,
		tagline: cleanText(value.tagline),
		positioning: cleanText(value.positioning),
		brandTraits: cleanTextArray(value.brandTraits).slice(0, 8),
		toneOfVoice: cleanTextArray(value.toneOfVoice).slice(0, 8),
		visualIdentity: cleanTextArray(value.visualIdentity).slice(0, 8),
		productFocus: cleanTextArray(value.productFocus).slice(0, 8),
		highlights: cleanTextArray(value.highlights).slice(0, 8),
		audiences: cleanTextArray(value.audiences).slice(0, 6),
		canonicalUrl: cleanText(value.canonicalUrl),
		contact: cleanText(value.contact),
		socialLinks: cleanTextArray(value.socialLinks).slice(0, 6),
	};
}

async function loadCatalogSnapshot() {
	const [categoriesResult, productsResult] = await Promise.allSettled([
		fetchNavigationCategories(),
		fetchProducts(),
	]);

	return {
		categories:
			categoriesResult.status === "fulfilled" ? categoriesResult.value : [],
		products: productsResult.status === "fulfilled" ? productsResult.value : [],
	};
}

async function fetchNavigationCategories() {
	const payload = await storefrontApiPost("category", {
		limit: 50,
		page: 1,
		associations: {
			children: {},
		},
	});

	return normalizeCategories(payload?.elements ?? payload?.data ?? []).slice(
		0,
		24,
	);
}

async function fetchProducts() {
	const payload = await storefrontApiPost("search", {
		limit: 12,
		page: 1,
	});

	return normalizeProducts(payload?.elements ?? payload?.data ?? []).slice(
		0,
		12,
	);
}

async function storefrontApiPost(path, body) {
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

	try {
		const response = await fetch(new URL(path, endpoint), {
			method: "POST",
			headers: {
				"content-type": "application/json",
				"sw-access-key": accessToken,
			},
			body: JSON.stringify(body),
			signal: controller.signal,
		});

		if (!response.ok) {
			throw new Error(`Store API ${path} returned ${response.status}`);
		}

		return response.json();
	} finally {
		clearTimeout(timeout);
	}
}

function buildLlmsTxt(input) {
	const brandContextLines = buildBrandContextLines(input.metadata);
	const sections = [
		`# ${input.metadata.brandName}`,
		`> ${input.metadata.description}`,
		"",
		"This file is generated from the current storefront metadata and Store API catalog snapshot. It should be refreshed whenever the brand, positioning, category focus, featured products, or canonical storefront URL changes.",
	];

	if (brandContextLines.length > 0) {
		sections.push("", "## Brand context", ...brandContextLines);
	}

	sections.push(
		"",
		"## Core storefront",
		`- [Home](${formatUrl(input.canonicalBaseUrl, "/")}): Primary storefront entry point.`,
		`- [Product search](${formatUrl(input.canonicalBaseUrl, "/search")}): Search and discovery route for the live catalog.`,
		`- [Cart](${formatUrl(input.canonicalBaseUrl, "/checkout/cart")}): Current cart and checkout entry route.`,
		`- [Full LLM context](${formatUrl(input.canonicalBaseUrl, "/llms-full.txt")}): Expanded storefront context, Store API access details, and catalog snapshot.`,
	);

	const categoryLines = input.categories
		.slice(0, 12)
		.map(
			(category) =>
				`- [${category.name}](${formatUrl(input.canonicalBaseUrl, category.path)}): ${category.description || "Storefront category."}`,
		);
	if (categoryLines.length > 0) {
		sections.push("", "## Categories", ...categoryLines);
	}

	const productLines = input.products
		.slice(0, 8)
		.map(
			(product) =>
				`- [${product.name}](${formatUrl(input.canonicalBaseUrl, product.path)}): ${product.description || "Catalog product."}`,
		);
	if (productLines.length > 0) {
		sections.push("", "## Products", ...productLines);
	}

	sections.push(
		"",
		"## Optional",
		`- [Wishlist](${formatUrl(input.canonicalBaseUrl, "/wishlist")}): Customer wishlist route.`,
		`- [Account](${formatUrl(input.canonicalBaseUrl, "/account")}): Customer account area.`,
		"",
		`Generated: ${input.generatedAt}`,
	);

	return sections.join("\n");
}

function buildLlmsFullTxt(input) {
	const brandContextLines = buildBrandContextLines(input.metadata);
	const lines = [
		`# ${input.metadata.brandName} full storefront context`,
		`> ${input.metadata.description}`,
		"",
		"## Brand context",
		`- Brand name: ${input.metadata.brandName}`,
		`- Description: ${input.metadata.description}`,
		`- Canonical storefront: ${input.canonicalBaseUrl || "Not configured"}`,
		`- Generated: ${input.generatedAt}`,
	];

	lines.push(...brandContextLines);

	if (input.metadata.audiences.length > 0) {
		lines.push(`- Audiences: ${input.metadata.audiences.join(", ")}`);
	}
	if (input.metadata.contact) {
		lines.push(`- Contact: ${input.metadata.contact}`);
	}
	if (input.metadata.socialLinks.length > 0) {
		lines.push(`- Social links: ${input.metadata.socialLinks.join(", ")}`);
	}

	if (input.metadata.highlights.length > 0) {
		lines.push("", "## Storefront highlights");
		for (const highlight of input.metadata.highlights) {
			lines.push(`- ${highlight}`);
		}
	}

	lines.push("", "## Storefront API");
	if (input.endpoint && input.accessToken) {
		lines.push(
			"The storefront uses the public Shopware Store API. The access token below is the public sales-channel Store API token used by this generated storefront, not an Admin API secret.",
			"",
			`- Store API endpoint: ${input.endpoint}`,
			`- Store API access key: ${input.accessToken}`,
			"- Authentication header: `sw-access-key: <Store API access key>`",
			"- Content header: `content-type: application/json`",
			'- Search products: `POST /search` with a JSON body such as `{ "limit": 10, "page": 1, "term": "query" }`.',
			'- List categories: `POST /category` with a JSON body such as `{ "limit": 50, "associations": { "children": {} } }`.',
			"- Load a product: `POST /product/{productId}`.",
			"- Resolve storefront SEO paths in the Nuxt app through the catch-all route backed by Shopware SEO URLs.",
		);
	} else {
		lines.push(
			"Store API details are injected when StoreForge generates or publishes a merchant storefront. The checked-in template intentionally does not embed demo catalog data, product IDs, category paths, or a Store API access key.",
			"",
			"- Store API endpoint: Not configured in the template file.",
			"- Store API access key: Not configured in the template file.",
			"- Catalog snapshots are generated only when `NUXT_PUBLIC_SHOPWARE_ENDPOINT` and `NUXT_PUBLIC_SHOPWARE_ACCESS_TOKEN` are provided.",
		);
	}

	lines.push(
		"",
		"## Important routes",
		`- Home: ${formatUrl(input.canonicalBaseUrl, "/")}`,
		`- Search: ${formatUrl(input.canonicalBaseUrl, "/search")}`,
		`- Cart: ${formatUrl(input.canonicalBaseUrl, "/checkout/cart")}`,
		`- Checkout: ${formatUrl(input.canonicalBaseUrl, "/checkout")}`,
		`- Account: ${formatUrl(input.canonicalBaseUrl, "/account")}`,
		`- Wishlist: ${formatUrl(input.canonicalBaseUrl, "/wishlist")}`,
	);

	if (input.categories.length > 0) {
		lines.push("", "## Current category snapshot");
		for (const category of input.categories) {
			lines.push(
				`- ${category.name}: ${formatUrl(input.canonicalBaseUrl, category.path)}${category.description ? ` - ${category.description}` : ""}`,
			);
			for (const child of category.children.slice(0, 4)) {
				lines.push(
					`  - ${child.name}: ${formatUrl(input.canonicalBaseUrl, child.path)}${child.description ? ` - ${child.description}` : ""}`,
				);
			}
		}
	}

	if (input.products.length > 0) {
		lines.push("", "## Current product snapshot");
		for (const product of input.products) {
			lines.push(
				`- ${product.name}: ${formatUrl(input.canonicalBaseUrl, product.path)}${product.description ? ` - ${product.description}` : ""}`,
			);
		}
	}

	lines.push(
		"",
		"## Maintenance notes",
		"- Keep `public/storefront-llms.json` aligned with major brand, positioning, audience, category, and product focus changes.",
		"- Run `bun run generate:llms` after updating the metadata so `public/llms.txt` and `public/llms-full.txt` reflect the latest storefront.",
	);

	return lines.join("\n");
}

function buildBrandContextLines(metadata) {
	const lines = [];

	if (metadata.tagline) {
		lines.push(`- Tagline: ${metadata.tagline}`);
	}
	if (metadata.positioning) {
		lines.push(`- Positioning: ${metadata.positioning}`);
	}
	if (metadata.brandTraits.length > 0) {
		lines.push(`- Brand traits: ${metadata.brandTraits.join(", ")}`);
	}
	if (metadata.toneOfVoice.length > 0) {
		lines.push(`- Tone of voice: ${metadata.toneOfVoice.join(", ")}`);
	}
	if (metadata.visualIdentity.length > 0) {
		lines.push(`- Visual identity: ${metadata.visualIdentity.join(", ")}`);
	}
	if (metadata.productFocus.length > 0) {
		lines.push(`- Product focus: ${metadata.productFocus.join(", ")}`);
	}

	return lines;
}

function normalizeCategories(items) {
	return asArray(items)
		.map((item) => {
			const name = translated(item, "name");
			if (!name) return null;
			return {
				id: cleanText(item.id),
				name,
				description: summarize(translated(item, "description")),
				path: categoryPath(item, name),
				children: normalizeCategories(item.children),
			};
		})
		.filter(Boolean);
}

function normalizeProducts(items) {
	return asArray(items)
		.map((item) => {
			const name = translated(item, "name");
			if (!name) return null;
			return {
				id: cleanText(item.id),
				name,
				description: summarize(translated(item, "description")),
				path: productPath(item, name),
			};
		})
		.filter(Boolean);
}

function translated(item, field) {
	return cleanText(item?.translated?.[field] ?? item?.[field]);
}

function categoryPath(item, name) {
	return (
		seoPath(item) || `/${slugify(name) || cleanText(item.id) || "category"}`
	);
}

function productPath(item, name) {
	return (
		seoPath(item) ||
		`/detail/${cleanText(item.id) || slugify(name) || "product"}`
	);
}

function seoPath(item) {
	const seoUrl = asArray(item?.seoUrls).find((candidate) =>
		cleanText(candidate?.seoPathInfo || candidate?.pathInfo),
	);
	const path = cleanText(seoUrl?.seoPathInfo || seoUrl?.pathInfo);
	return path ? `/${path.replace(/^\/+/, "")}` : "";
}

function formatUrl(baseUrl, path) {
	const normalizedPath = `/${cleanText(path).replace(/^\/+/, "")}`;
	if (!baseUrl) return normalizedPath;

	return new URL(normalizedPath, baseUrl).toString();
}

function normalizeEndpoint(value) {
	const normalized = value.trim();
	return normalized.endsWith("/") ? normalized : `${normalized}/`;
}

function normalizeCanonicalBaseUrl(value) {
	const trimmed = cleanText(value);
	if (!trimmed) return "";

	try {
		const parsed = new URL(trimmed);
		return parsed.toString().replace(/\/+$/, "/");
	} catch {
		return trimmed.startsWith("/")
			? trimmed
			: `/${trimmed.replace(/^\/+/, "")}`;
	}
}

function cleanText(value) {
	if (typeof value !== "string") return "";

	return value
		.normalize("NFKD")
		.replace(/\p{M}/gu, "")
		.replace(/[\u2010-\u2015]/g, " - ")
		.replace(/[\u2018\u2019]/g, "'")
		.replace(/[\u201C\u201D]/g, '"')
		.replace(/\u2026/g, "...")
		.replace(/<[^>]*>/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}

function cleanTextArray(value) {
	return asArray(value).map(cleanText).filter(Boolean);
}

function summarize(value) {
	const text = cleanText(value);
	if (!text) return "";
	return text.length > 180 ? `${text.slice(0, 177).trim()}...` : text;
}

function asArray(value) {
	return Array.isArray(value) ? value : [];
}

function slugify(value) {
	return cleanText(value)
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}
