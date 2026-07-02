// https://nuxt.com/docs/api/configuration/nuxt-config
import { createResolver } from "@nuxt/kit";

const { resolve } = createResolver(import.meta.url);

function parseIntegerEnv(value: string | undefined) {
	if (!value) {
		return undefined;
	}

	const parsed = Number.parseInt(value, 10);
	return Number.isFinite(parsed) ? parsed : undefined;
}

function normalizeBasePath(value: string | undefined) {
	if (!value) {
		return "/";
	}

	const trimmed = value.trim();
	if (!trimmed) {
		return "/";
	}

	const withLeadingSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
	return withLeadingSlash.endsWith("/")
		? withLeadingSlash
		: `${withLeadingSlash}/`;
}

function buildPreviewViteServerBase(value: string | undefined) {
	const basePath = normalizeBasePath(value);
	return basePath === "/" ? "/_nuxt/" : `${basePath}_nuxt/`;
}

function normalizeOptionalPath(value: string | undefined) {
	if (!value) {
		return undefined;
	}

	const trimmed = value.trim();
	if (!trimmed) {
		return undefined;
	}

	return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

function parseHmrProtocol(value: string | undefined) {
	if (value === "ws" || value === "wss") {
		return value;
	}

	return undefined;
}

const previewWatchIgnored = [
	"**/.git/**",
	"**/.agents/**",
	"**/.nuxt/**",
	"**/.output/**",
	"**/.studio-preview/**",
	"**/node_modules/**",
];

const previewHmrConfig =
	process.env.STUDIO_PREVIEW_HMR_HOST ||
	process.env.STUDIO_PREVIEW_HMR_PROTOCOL ||
	process.env.STUDIO_PREVIEW_HMR_PORT ||
	process.env.STUDIO_PREVIEW_HMR_CLIENT_PORT ||
	process.env.STUDIO_PREVIEW_HMR_PATH
		? {
				...(parseHmrProtocol(process.env.STUDIO_PREVIEW_HMR_PROTOCOL)
					? {
							protocol: parseHmrProtocol(
								process.env.STUDIO_PREVIEW_HMR_PROTOCOL,
							),
						}
					: {}),
				...(process.env.STUDIO_PREVIEW_HMR_HOST
					? { host: process.env.STUDIO_PREVIEW_HMR_HOST }
					: {}),
				port: parseIntegerEnv(process.env.STUDIO_PREVIEW_HMR_PORT),
				clientPort: parseIntegerEnv(process.env.STUDIO_PREVIEW_HMR_CLIENT_PORT),
				path: normalizeOptionalPath(process.env.STUDIO_PREVIEW_HMR_PATH),
			}
		: undefined;

const previewWatchConfig = {
	ignored: previewWatchIgnored,
	...(process.env.STUDIO_PREVIEW_VITE_USE_POLLING === "true"
		? {
				usePolling: true,
				interval:
					parseIntegerEnv(process.env.STUDIO_PREVIEW_VITE_POLLING_INTERVAL) ??
					250,
				awaitWriteFinish: {
					stabilityThreshold: 400,
					pollInterval:
						parseIntegerEnv(process.env.STUDIO_PREVIEW_VITE_POLLING_INTERVAL) ??
						250,
				},
			}
		: {}),
};

// The preview is served from the E2B sandbox's public URL
// (https://3100-<id>.e2b.app), so Vite's host check needs that host allowed.
// ".e2b.app" is a leading-dot entry that matches all *.e2b.app subdomains, so
// any sandbox host works. host.docker.internal stays for local-docker prompt-lab.
const previewAllowedHosts = [".e2b.app", "host.docker.internal"];

const previewStrictPort =
	process.env.STUDIO_PREVIEW_STRICT_PORT === "true" ? true : undefined;
const previewBasePath = normalizeBasePath(
	process.env.STUDIO_PREVIEW_BASE_PATH || process.env.NUXT_APP_BASE_URL,
);
const previewViteServerBase = buildPreviewViteServerBase(
	process.env.STUDIO_PREVIEW_BASE_PATH || process.env.NUXT_APP_BASE_URL,
);
const previewTemplateRoot = process.env.TEMPLATE_BAKED_PATH || "/opt/template";
const previewFsAllow = Array.from(
	new Set([
		resolve("."),
		resolve("./app"),
		resolve("./i18n"),
		previewTemplateRoot,
		`${previewTemplateRoot}/node_modules`,
	]),
);
const previewSvgCacheControl =
	process.env.NODE_ENV === "production"
		? "public, max-age=31536000, immutable"
		: "no-cache, no-store, must-revalidate";
const previewPickerClientScript =
	process.env.STUDIO_PREVIEW_PICKER_CLIENT_SCRIPT;
const previewPickerClientUrl = process.env.STUDIO_PREVIEW_PICKER_CLIENT_URL;
const isStudioPreviewRuntime = Boolean(
	process.env.STUDIO_PREVIEW_BASE_PATH ||
		previewPickerClientScript ||
		previewPickerClientUrl,
);
const previewPickerClientHeadScript = previewPickerClientScript
	? {
			innerHTML: previewPickerClientScript,
			"data-storeforge-picker-client": "",
		}
	: previewPickerClientUrl
		? {
				src: previewPickerClientUrl,
				defer: true,
				"data-storeforge-picker-client": "",
			}
		: null;

// Shopware Experience Studio hosts the generated artifact behind a CloudFront/S3 setup
// that serves the tenant index for every URL and relies on Shopware's
// [...all].vue catch-all to resolve routes client-side. In that mode the
// prerendered HTML should be an empty SPA shell so visitors don't see the
// homepage flash before hydration navigates to the actual route. Unset, the
// template behaves exactly as it does in development and standalone use.
const publishAsSpa = process.env.STOREFRONT_PUBLISH_SPA === "true";

export default defineNuxtConfig({
	extends: ["@shopware/composables/nuxt-layer"],
	compatibilityDate: "2025-04-15",
	devtools: { enabled: !isStudioPreviewRuntime },
	ssr: !publishAsSpa,
	// Nitro defaults to prerendering "/" and crawling every internal link from
	// it, which baked every category and product payload into the artifact. In
	// SPA-publish mode emit only the empty shell — the catch-all page resolves
	// data at runtime against the Shopware Store API.
	...(publishAsSpa
		? {
				nitro: {
					prerender: {
						crawlLinks: false,
						routes: [],
					},
				},
			}
		: {}),
	app: {
		baseURL: previewBasePath,
		head: {
			...(previewPickerClientHeadScript
				? {
						script: [previewPickerClientHeadScript],
					}
				: {}),
		},
	},
	// Dev-environment shims for broken ESM imports — see app/shims/ for details.
	alias: {
		// Bare "unocss" eagerly loads @babel/traverse (Node-only) via
		// @unocss/transformer-attributify-jsx, crashing the browser dev build.
		// Shim re-exports only the safe sub-packages actually used.
		unocss: resolve("./app/shims/unocss.ts"),
		// css-tree deep-imports source-map-js/lib/source-map-generator.js using
		// ESM syntax, but that file is CJS. Vite serves it raw in dev, breaking
		// the named import. Redirect to the top-level entry which Vite CJS-wraps.
		"source-map-js/lib/source-map-generator.js": "source-map-js",
	},
	modules: [
		"@vueuse/nuxt",
		"@unocss/nuxt",
		"@shopware/nuxt-module",
		"@nuxtjs/i18n",
		"@nuxt/icon",
		"@nuxt/image",
		"@nuxt/a11y",
	],
	// Rewrite `<NuxtImg :src="/img/...">` so the src is prefixed with the
	// deployed `app.baseURL` (e.g. `/{tenantId}/`). Without this, the static
	// image provider emits the literal `/img/...` path and the publish host
	// interprets the first segment as a tenant id and 404s.
	image: {
		alias: {
			"/img": `${previewBasePath.replace(/\/+$/, "")}/img`,
		},
	},
	runtimeConfig: {
		public: {
			shopware: {
				endpoint: "https://demo-frontends.shopware.store/store-api/",
				accessToken: "SWSCNWDGMUWZM0TLVUU0YKLQVW",
				devStorefrontUrl: "",
			},
		},
	},
	typescript: {
		strict: true,
	},
	a11y: {
		enabled: !isStudioPreviewRuntime,
	},
	features: {
		inlineStyles: true,
	},
	vite: {
		base: previewViteServerBase,
		optimizeDeps: {
			include: [
				"@unocss/preset-attributify",
				"@unocss/preset-icons",
				"@unocss/preset-typography",
				"@unocss/preset-wind3",
			],
		},
		server: {
			allowedHosts: previewAllowedHosts,
			...(previewStrictPort ? { strictPort: true } : {}),
			...(previewHmrConfig ? { hmr: previewHmrConfig } : {}),
			...(previewWatchConfig ? { watch: previewWatchConfig } : {}),
			fs: {
				allow: previewFsAllow,
			},
		},
	},
	css: ["@unocss/reset/tailwind-compat.css"],
	unocss: {
		nuxtLayers: true,
	},
	components: [
		{
			path: resolve("./app/components"),
			priority: 2,
			global: true,
			extensions: [".vue"],
		},
	],
	i18n: {
		strategy: "prefix_except_default",
		defaultLocale: "en-GB",
		detectBrowserLanguage: false,
		langDir: "./src/langs/",
		vueI18n: resolve("./config"),
		locales: [
			{
				code: "en-GB",
				language: "en-GB",
				file: "en-GB.ts",
			},
			{
				code: "de-DE",
				file: "de-DE.ts",
				language: "de-DE",
			},
		],
	},
	icon: {
		customCollections: [
			{
				prefix: "shopware",
				dir: resolve("./app/assets/icons"),
			},
		],
	},
	routeRules: {
		"/**": {
			// 60-minute ISR in production only. In `nuxt dev` Nitro's FS-based
			// payload cache collides root vs. subpath keys (it writes the root
			// payload as a file at `.nuxt/cache/nuxt/payload`, then any nested
			// route like `/Furniture/` tries to write `payload/Furniture` and
			// crashes with ENOTDIR), which takes the dev server down.
			isr: process.env.NODE_ENV === "production" ? 60 * 60 : false,
		},
		"/**/*.svg": {
			headers: {
				"Cache-Control": previewSvgCacheControl,
			},
		},
		"/checkout": {
			ssr: false,
			headers: {
				"Cache-Control": "no-cache, no-store, must-revalidate",
			},
		},
		"/checkout/**": {
			ssr: false,
		},
		"/account": {
			ssr: false,
		},
		"/account/**": {
			ssr: false,
		},
		"/wishlist": {
			ssr: false,
		},
	},
	imports: {
		dirs: [
			"utils",
			"utils/**",
			resolve("./i18n/utils"),
			resolve("./i18n/src/helpers"),
		],
	},
});
