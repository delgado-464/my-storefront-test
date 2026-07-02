<script setup lang="ts">
import { getProductName, getTranslatedProperty } from "@shopware/helpers";
import { useEntityPageHead } from "#imports";
import type { Schemas } from "#shopware";

const props = defineProps<{
	navigationId: string;
}>();

const { search } = useProductSearch();
const { addProduct } = useCart();
const { pushError, pushSuccess } = useNotifications();
const { t } = useI18n();
const errors = ref<string[]>([]);
const quantity = ref(1);
const PAGE_CACHE = { maxAge: 5 * 60 * 1000, staleMaxAge: 60 * 60 * 1000 };

const { data, error } = await useAsyncData(
	`productPage${props.navigationId}`,
	() =>
		swrCache(
			`product:${props.navigationId}`,
			async () => {
				const responses = await Promise.allSettled([
					search(props.navigationId, {
						associations: {
							seoUrls: {},
						},
					}),
				]);

				errors.value = [];
				for (const response of responses) {
					if (response.status === "rejected") {
						console.error("[FrontendDetailPage.vue]", response.reason.message);
						errors.value.push(response.reason.message);
					}
				}

				return {
					productResponse:
						responses[0].status === "fulfilled" ? responses[0].value : null,
				};
			},
			{
				...PAGE_CACHE,
				shouldCache: (result) => !!result?.productResponse?.product,
			},
		),
);
const productResponse = data.value?.productResponse;

if (!productResponse) {
	const statusMessage = error.value?.message || errors.value.join(", ");
	console.error("[FrontendDetailPage.vue]", statusMessage);
	throw createError({
		statusCode: 500,
		message: statusMessage,
	});
}

useProductJsonLD(productResponse.product);

const { product } = useProduct(
	productResponse.product,
	productResponse.configurator,
);

const { getOptionGroups, getSelectedOptions, handleChange, isLoadingOptions } =
	useProductConfigurator();

useEntityPageHead(product, { mainShopTitle: "Shopware Frontends Demo Store" });

const productName = computed(
	() => getProductName({ product: product.value }) || product.value?.name || "",
);
const productDescription = computed(() => {
	const description = getTranslatedProperty(product.value, "description");
	return typeof description === "string" ? description : "";
});
const manufacturerName = computed(
	() => product.value?.manufacturer?.name || "",
);
const minimumPurchase = computed(() => product.value?.minPurchase || 1);
const maximumPurchase = computed(
	() =>
		product.value?.calculatedMaxPurchase ||
		product.value?.maxPurchase ||
		Number.MAX_SAFE_INTEGER,
);
const availabilityLabel = computed(() => {
	if (!product.value?.available) {
		return t("product.availability.outOfStock");
	}

	if (
		typeof product.value.availableStock === "number" &&
		product.value.availableStock > 0 &&
		product.value.availableStock <= 5
	) {
		return t("product.availability.onlyLeft", {
			count: product.value.availableStock,
		});
	}

	return t("product.availability.inStock");
});
const groupedProperties = computed(() => {
	const groups = new Map<string, string[]>();

	for (const property of product.value?.properties ?? []) {
		const groupName = getTranslatedProperty(property.group, "name");
		const optionName = getTranslatedProperty(property, "name");

		if (typeof groupName !== "string" || typeof optionName !== "string") {
			continue;
		}

		const values = groups.get(groupName) ?? [];
		values.push(optionName);
		groups.set(groupName, values);
	}

	return Array.from(groups.entries()).map(([name, values]) => ({
		name,
		values,
	}));
});

watch(
	() => product.value?.id,
	() => {
		quantity.value = minimumPurchase.value;
	},
	{ immediate: true },
);

function normalizeQuantity(value: number) {
	const step = Math.max(product.value?.purchaseSteps || 1, 1);
	const minimum = minimumPurchase.value;
	const maximum = maximumPurchase.value;
	const floored = Math.max(minimum, Math.floor(value || minimum));
	const stepsFromMinimum = Math.floor((floored - minimum) / step);
	return Math.min(maximum, minimum + Math.max(stepsFromMinimum, 0) * step);
}

function isOptionSelected(groupId: string, optionId: string) {
	return getSelectedOptions.value[groupId] === optionId;
}

async function handleAddToCart() {
	if (!product.value?.id || !product.value.available) {
		return;
	}

	try {
		await addProduct({
			id: product.value.id,
			quantity: normalizeQuantity(quantity.value),
		});
		pushSuccess(t("account.messages.productsAdded"));
	} catch (addToCartError) {
		console.error(addToCartError);
		pushError(t("errors.addToCartError"));
	}
}
</script>

<template>
  <div
    v-if="product"
    class="container mx-auto flex flex-col gap-10 px-6 pb-14 sm:px-0"
  >
    <section class="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <ProductGallery :product="product" />

      <div class="flex flex-col gap-6 rounded-[2rem] border border-[#2f2218]/10 bg-white/85 p-6 shadow-[0_24px_65px_rgba(47,34,24,0.08)] lg:sticky lg:top-28 lg:p-8">
        <div class="flex flex-wrap items-center gap-3">
          <span class="rounded-full bg-[#efe4d7] px-3 py-1 text-xs uppercase tracking-[0.24em] text-[#6b5648]">
            {{ availabilityLabel }}
          </span>
          <span
            v-if="manufacturerName"
            class="text-sm text-[#6b5648]"
          >
            {{ manufacturerName }}
          </span>
        </div>

        <div class="flex flex-col gap-3">
          <h1 class="text-4xl font-semibold leading-tight text-[#2f2218]">
            {{ productName }}
          </h1>
          <p
            v-if="product.ratingAverage"
            class="text-sm text-[#6b5648]"
          >
            {{ product.ratingAverage.toFixed(1) }}/5
          </p>
          <p
            v-if="productDescription"
            class="max-w-2xl text-base leading-7 text-[#5b493d]"
          >
            {{ productDescription.replace(/<[^>]*>/g, "").slice(0, 180) }}
          </p>
        </div>

        <div class="flex flex-wrap items-end gap-3">
          <div class="text-3xl font-semibold text-[#2f2218]">
            <SharedPrice :value="product.calculatedPrice?.unitPrice" />
          </div>
          <div
            v-if="product.calculatedCheapestPrice?.hasRange"
            class="text-sm text-[#6b5648]"
          >
            {{ $t("product.price.from") }}
          </div>
        </div>

        <div class="grid gap-4 rounded-[1.5rem] bg-[#f3ece4] p-5 sm:grid-cols-[auto_1fr] sm:items-end">
          <div>
            <p class="mb-2 text-sm text-[#6b5648]">
              {{ $t("form.quantitySelect.label") }}
            </p>
            <FormQuantitySelect v-model="quantity" />
          </div>
          <FormBaseButton
            class="w-full"
            :disabled="!product.available"
            @click="handleAddToCart"
            :label="product.available ? $t('product.addToCart') : $t('product.availability.outOfStock')"
          />
        </div>

        <div v-if="getOptionGroups.length" class="flex flex-col gap-5">
          <div
            v-for="group in getOptionGroups"
            :key="group.id"
            class="flex flex-col gap-3"
          >
            <div class="flex items-center justify-between gap-3">
              <p class="text-sm font-semibold text-[#2f2218]">
                {{ group.name }}
              </p>
              <p
                v-if="getSelectedOptions[group.id]"
                class="text-sm text-[#6b5648]"
              >
                {{ $t("product.variantOptions.selected") }}
              </p>
            </div>
            <div class="flex flex-wrap gap-3">
              <button
                v-for="option in group.options || []"
                :key="option.id"
                type="button"
                class="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition"
                :class="
                  isOptionSelected(group.id, option.id)
                    ? 'border-[#2f2218] bg-[#2f2218] text-[#f6f1ea]'
                    : 'border-[#2f2218]/12 bg-white text-[#2f2218] hover:border-[#7a5c47]'
                "
                :disabled="isLoadingOptions"
                @click="handleChange(group.id, option.id)"
              >
                <span
                  v-if="option.colorHexCode"
                  class="h-3 w-3 rounded-full border border-white/40"
                  :style="{ backgroundColor: option.colorHexCode }"
                />
                <span>{{ option.name }}</span>
              </button>
            </div>
          </div>
        </div>

        <div class="grid gap-3 rounded-[1.5rem] border border-[#2f2218]/10 p-5 sm:grid-cols-2">
          <div v-if="product.productNumber">
            <p class="text-xs uppercase tracking-[0.2em] text-[#8a7261]">
              {{ $t("product.details.sku") }}
            </p>
            <p class="mt-1 font-medium text-[#2f2218]">
              {{ product.productNumber }}
            </p>
          </div>
          <div v-if="manufacturerName">
            <p class="text-xs uppercase tracking-[0.2em] text-[#8a7261]">
              {{ $t("product.details.brand") }}
            </p>
            <p class="mt-1 font-medium text-[#2f2218]">
              {{ manufacturerName }}
            </p>
          </div>
          <div v-if="product.deliveryTime?.translated?.name || product.deliveryTime?.name">
            <p class="text-xs uppercase tracking-[0.2em] text-[#8a7261]">
              {{ $t("product.details.deliveryTime") }}
            </p>
            <p class="mt-1 font-medium text-[#2f2218]">
              {{ product.deliveryTime?.translated?.name || product.deliveryTime?.name }}
            </p>
          </div>
          <div v-if="typeof product.availableStock === 'number'">
            <p class="text-xs uppercase tracking-[0.2em] text-[#8a7261]">
              {{ $t("product.details.stock") }}
            </p>
            <p class="mt-1 font-medium text-[#2f2218]">
              {{ product.availableStock }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div class="rounded-[2rem] border border-[#2f2218]/10 bg-white/85 p-6 shadow-[0_18px_50px_rgba(47,34,24,0.06)] lg:p-8">
        <h2 class="text-2xl font-semibold text-[#2f2218]">
          {{ $t("product.sections.description") }}
        </h2>
        <SharedHtmlContent
          :content="productDescription"
          class="mt-5 text-[#5b493d]"
        />
      </div>

      <div
        v-if="groupedProperties.length"
        class="rounded-[2rem] border border-[#2f2218]/10 bg-white/85 p-6 shadow-[0_18px_50px_rgba(47,34,24,0.06)] lg:p-8"
      >
        <h2 class="text-2xl font-semibold text-[#2f2218]">
          {{ $t("product.sections.specifications") }}
        </h2>
        <dl class="mt-5 space-y-4">
          <div
            v-for="group in groupedProperties"
            :key="group.name"
            class="grid gap-1 border-b border-[#2f2218]/10 pb-4 last:border-b-0 last:pb-0"
          >
            <dt class="text-sm text-[#6b5648]">
              {{ group.name }}
            </dt>
            <dd class="font-medium text-[#2f2218]">
              {{ group.values.join(", ") }}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  </div>
</template>
