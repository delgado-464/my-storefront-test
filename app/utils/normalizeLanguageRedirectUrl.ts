interface NormalizeLanguageRedirectUrlOptions {
	availableLocales: readonly string[];
	defaultLocale: string;
}

export function normalizeLanguageRedirectUrl(
	redirectUrl: string,
	options: NormalizeLanguageRedirectUrlOptions,
): string {
	const url = new URL(redirectUrl);
	const pathSegments = url.pathname.split("/");
	const localeSegment = pathSegments[1];

	if (!localeSegment) {
		return url.toString();
	}

	const matchedLocale = options.availableLocales.find(
		(locale) => locale.toLowerCase() === localeSegment.toLowerCase(),
	);

	if (!matchedLocale) {
		return url.toString();
	}

	if (matchedLocale.toLowerCase() === options.defaultLocale.toLowerCase()) {
		pathSegments.splice(1, 1);
		url.pathname = pathSegments.join("/") || "/";
		return url.toString();
	}

	pathSegments[1] = matchedLocale;
	url.pathname = pathSegments.join("/");

	return url.toString();
}
