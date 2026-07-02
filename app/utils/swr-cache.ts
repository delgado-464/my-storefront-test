type Entry<T> = { data: T; freshUntil: number; staleUntil: number };

const cache = new Map<string, Entry<unknown>>();
const inflight = new Map<string, Promise<unknown>>();

export type SwrCacheOptions<T> = {
	maxAge: number;
	staleMaxAge: number;
	shouldCache?: (data: T) => boolean;
};

export async function swrCache<T>(
	key: string,
	loader: () => Promise<T>,
	opts: SwrCacheOptions<T>,
): Promise<T> {
	// Active on both SSR and CSR. Server-side protects against upstream rate
	// limiters under parallel renders. Client-side deduplicates SPA navigations
	// within a single tab — Nuxt's useAsyncData only reuses payload during
	// hydration, so without this every client-side category click would re-hit
	// the API. The module-level Map is scoped to one tab's JS context, so no
	// cross-user leakage is possible.
	const now = Date.now();
	const entry = cache.get(key) as Entry<T> | undefined;

	if (entry && entry.freshUntil > now) {
		return entry.data;
	}

	const runAndStore = () => {
		const existing = inflight.get(key) as Promise<T> | undefined;
		if (existing) return existing;
		const promise = loader()
			.then((data) => {
				if (!opts.shouldCache || opts.shouldCache(data)) {
					cache.set(key, {
						data,
						freshUntil: Date.now() + opts.maxAge,
						staleUntil: Date.now() + opts.staleMaxAge,
					});
				}
				return data;
			})
			.finally(() => {
				inflight.delete(key);
			});
		inflight.set(key, promise);
		return promise;
	};

	if (entry && entry.staleUntil > now) {
		runAndStore().catch((e) => {
			console.warn(
				`[swrCache] background revalidate ${key} failed:`,
				e instanceof Error ? e.message : e,
			);
		});
		return entry.data;
	}

	return runAndStore();
}
