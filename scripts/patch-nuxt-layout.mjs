/**
 * Patches nuxt-layout.js to fix a bug where `for...in` on the vue-router
 * route reactive proxy misses non-enumerable properties like `matched`.
 * This causes "Cannot read properties of undefined (reading 'length')"
 * in NuxtPage when used with @nuxtjs/i18n + Shopware layers.
 *
 * See: https://github.com/nuxt/nuxt/issues/31795
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const layoutPath = resolve(
	import.meta.dirname,
	"../node_modules/nuxt/dist/app/components/nuxt-layout.js",
);
const shopwareNuxtModuleTypesPath = resolve(
	import.meta.dirname,
	"../node_modules/@shopware/nuxt-module/src.d.ts",
);
const shopwareNuxtModuleTypesContent =
	'export type { ShopwareNuxtOptions } from "./dist/index";\n';

function ensureShopwareNuxtModuleTypes() {
	if (
		!existsSync(shopwareNuxtModuleTypesPath) ||
		readFileSync(shopwareNuxtModuleTypesPath, "utf-8") !==
			shopwareNuxtModuleTypesContent
	) {
		writeFileSync(
			shopwareNuxtModuleTypesPath,
			shopwareNuxtModuleTypesContent,
			"utf-8",
		);
	}
}

let content = readFileSync(layoutPath, "utf-8");

const marker = "provide(PageRouteSymbol, shallowReactive(reactiveChildRoute))";

if (content.includes("extraKey") && content.includes(marker)) {
	ensureShopwareNuxtModuleTypes();
	console.log("[patch-nuxt-layout] Already patched, skipping.");
	process.exit(0);
}

if (!content.includes(marker)) {
	console.error(
		"[patch-nuxt-layout] Could not find patch target in nuxt-layout.js",
	);
	process.exit(1);
}

const patch = `for (const _extraKey of ["matched", "redirectedFrom", "href"]) {
        if (!(_extraKey in reactiveChildRoute) && _extraKey in vueRouterRoute) {
          Object.defineProperty(reactiveChildRoute, _extraKey, {
            enumerable: true,
            get: () => props.isRenderingNewLayout(props.name) ? vueRouterRoute[_extraKey] : injectedRoute[_extraKey]
          });
        }
      }
      ${marker}`;

content = content.replace(marker, patch);

writeFileSync(layoutPath, content, "utf-8");
ensureShopwareNuxtModuleTypes();
console.log("[patch-nuxt-layout] Patched successfully.");
