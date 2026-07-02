import { readFile, readdir } from "node:fs/promises";
import { extname, relative } from "node:path";

const I18N_DIRECTORY = new URL("../i18n/", import.meta.url);
const APP_DIRECTORY = new URL("../app/", import.meta.url);
const LOCALE_CODES = ["en-GB", "de-DE"];
const SOURCE_FILE_EXTENSIONS = new Set([".ts", ".vue"]);
const LOCALE_FILE_EXTENSION = ".json";
const TRANSLATION_CALL_PATTERN =
	/(?:\$t|(?<![\w$.])t|(?<![\w$.])te)\(\s*(['"`])((?:\\.|(?!\1).)+)\1/g;

async function main() {
	const issues = [];
	const localeTrees = await loadLocaleTrees(issues);
	const usedTranslationKeys = await collectUsedTranslationKeys();

	validateUsedTranslationKeys(localeTrees, usedTranslationKeys, issues);

	if (issues.length === 0) {
		return;
	}

	for (const issue of issues) {
		console.error(issue);
	}

	process.exitCode = 1;
}

async function loadLocaleTrees(issues) {
	const localeTrees = {};

	for (const localeCode of LOCALE_CODES) {
		localeTrees[localeCode] = await loadLocaleTree(localeCode, issues);
	}

	return localeTrees;
}

async function loadLocaleTree(localeCode, issues) {
	const localeDirectoryUrl = new URL(`${localeCode}/`, I18N_DIRECTORY);
	const localeTree = {};
	const entries = await readdir(localeDirectoryUrl, { withFileTypes: true });

	for (const entry of entries) {
		if (!entry.isFile() || extname(entry.name) !== LOCALE_FILE_EXTENSION) {
			continue;
		}

		const fileUrl = new URL(entry.name, localeDirectoryUrl);
		const payload = JSON.parse(await readFile(fileUrl, "utf8"));
		const unsafeIssue = findUnsafeLocaleAtSign(payload, "");

		if (unsafeIssue) {
			issues.push(
				`${relative(i18nBasePath(), fileUrl.pathname)}:${unsafeIssue.path} contains a raw @ that is unsafe for Vue I18n: ${JSON.stringify(unsafeIssue.value)}`,
			);
		}

		Object.assign(localeTree, payload);
	}

	return localeTree;
}

async function collectUsedTranslationKeys() {
	const keyUsage = new Map();
	await collectTranslationKeysFromDirectory(APP_DIRECTORY, keyUsage);
	return keyUsage;
}

async function collectTranslationKeysFromDirectory(directoryUrl, keyUsage) {
	const entries = await readdir(directoryUrl, { withFileTypes: true });

	for (const entry of entries) {
		const entryUrl = new URL(
			`${entry.name}${entry.isDirectory() ? "/" : ""}`,
			directoryUrl,
		);

		if (entry.isDirectory()) {
			await collectTranslationKeysFromDirectory(entryUrl, keyUsage);
			continue;
		}

		if (!entry.isFile() || !SOURCE_FILE_EXTENSIONS.has(extname(entry.name))) {
			continue;
		}

		await collectTranslationKeysFromFile(entryUrl, keyUsage);
	}
}

async function collectTranslationKeysFromFile(fileUrl, keyUsage) {
	const source = await readFile(fileUrl, "utf8");
	const relativePath = relative(appBasePath(), fileUrl.pathname);

	for (const match of source.matchAll(TRANSLATION_CALL_PATTERN)) {
		const key = normalizeTranslationKey(match[2]);
		if (!key || key.includes("${")) {
			continue;
		}

		if (!keyUsage.has(key)) {
			keyUsage.set(key, new Set());
		}

		keyUsage.get(key).add(relativePath);
	}
}

function normalizeTranslationKey(value) {
	return value
		.trim()
		.replaceAll("\\'", "'")
		.replaceAll('\\"', '"')
		.replaceAll("\\`", "`");
}

function validateUsedTranslationKeys(localeTrees, keyUsage, issues) {
	for (const [key, files] of keyUsage.entries()) {
		const missingLocales = LOCALE_CODES.filter(
			(localeCode) => !hasNestedKey(localeTrees[localeCode], key),
		);

		if (missingLocales.length === 0) {
			continue;
		}

		issues.push(
			`Missing translation key ${JSON.stringify(key)} in ${missingLocales.join(", ")}. Used by: ${[...files].sort().join(", ")}`,
		);
	}

	if (issues.length > 0) {
		issues.push(
			"Use \\\\@, {'@'}, @:linked.key, @.modifier:{'linked.key'}, or rewrite the copy without @.",
		);
	}
}

function hasNestedKey(value, keyPath) {
	const segments = keyPath.split(".");
	let current = value;

	for (const segment of segments) {
		if (!current || typeof current !== "object" || !(segment in current)) {
			return false;
		}

		current = current[segment];
	}

	return true;
}

function findUnsafeLocaleAtSign(value, keyPath) {
	if (Array.isArray(value)) {
		for (const [index, nested] of value.entries()) {
			const nextPath = keyPath ? `${keyPath}[${index}]` : `[${index}]`;
			const issue = findUnsafeLocaleAtSign(nested, nextPath);
			if (issue) {
				return issue;
			}
		}

		return null;
	}

	if (value && typeof value === "object") {
		for (const [key, nested] of Object.entries(value)) {
			const nextPath = keyPath ? `${keyPath}.${key}` : key;
			const issue = findUnsafeLocaleAtSign(nested, nextPath);
			if (issue) {
				return issue;
			}
		}

		return null;
	}

	if (typeof value !== "string" || !containsUnsafeLocaleAtSign(value)) {
		return null;
	}

	return {
		path: keyPath || "<root>",
		value,
	};
}

function containsUnsafeLocaleAtSign(value) {
	const normalized = value.replaceAll("{'@'}", "");

	for (let index = 0; index < normalized.length; index += 1) {
		if (normalized[index] !== "@") {
			continue;
		}

		if (index > 0 && normalized[index - 1] === "\\") {
			continue;
		}

		if (
			index + 1 < normalized.length &&
			[":", "."].includes(normalized[index + 1])
		) {
			continue;
		}

		return true;
	}

	return false;
}

function appBasePath() {
	return new URL("../app/", import.meta.url).pathname;
}

function i18nBasePath() {
	return new URL("../i18n/", import.meta.url).pathname;
}

await main();
