/**
 * Browser-safe shim for the bare "unocss" import.
 *
 * Problem: the top-level `unocss` bundle eagerly pulls in
 * @unocss/transformer-attributify-jsx → @babel/traverse, which is Node-only
 * and crashes when Vite serves it to the browser during dev.
 *
 * This shim re-exports only the symbols that are actually used from their
 * individual (browser-safe) packages, and is wired up via a Vite alias in
 * nuxt.config.ts so that `import { presetWind3 } from "unocss"` resolves here
 * instead of the real unocss entry point.
 */

// Presets — re-exported from their individual packages
export { presetWind3 } from "@unocss/preset-wind3";
export { presetAttributify } from "@unocss/preset-attributify";
export { presetIcons } from "@unocss/preset-icons";
export { presetTypography } from "@unocss/preset-typography";

// @unocss/core does not export defineConfig in this version,
// so we provide an identity helper.
import type { UserConfig } from "@unocss/core";
export function defineConfig<T extends object = object>(
	config: UserConfig<T>,
): UserConfig<T> {
	return config;
}
