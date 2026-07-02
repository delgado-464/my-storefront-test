<script setup lang="ts">
import {
	getMainImageUrl,
	getProductName,
	getProductRoute,
} from "@shopware/helpers";
import type { Schemas } from "#shopware";

const props = defineProps<{
	product: Schemas["Product"];
}>();

const { addProduct } = useCart();
const { pushError, pushSuccess } = useNotifications();
const { t } = useI18n();
const localePath = useLocalePath();
const { formatLink } = useInternationalization(localePath);

const addingProduct = ref(false);

const productName = computed(
	() => getProductName({ product: props.product }) || props.product.name,
);
const productUrl = computed(() => formatLink(getProductRoute(props.product)));
const imageUrl = computed(() => getMainImageUrl(props.product) || "");
const isRangePrice = computed(() =>
	Boolean(props.product.calculatedCheapestPrice?.hasRange),
);
const isAvailable = computed(() => Boolean(props.product.available));

async function handleAddToCart() {
	if (!isAvailable.value) {
		return;
	}

	try {
		addingProduct.value = true;
		await addProduct({ id: props.product.id, quantity: 1 });
		pushSuccess(t("account.messages.productsAdded"));
	} catch (error) {
		console.error(error);
		pushError(t("errors.addToCartError"));
	} finally {
		addingProduct.value = false;
	}
}
</script>

<template>
  <article class="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-[#2f2218]/10 bg-white/90 shadow-[0_18px_45px_rgba(47,34,24,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(47,34,24,0.12)]">
    <NuxtLink :to="productUrl" class="flex flex-1 flex-col">
      <div class="aspect-[4/5] overflow-hidden bg-[#efe4d7]">
        <NuxtImg
          v-if="imageUrl"
          :src="imageUrl"
          :alt="productName"
          class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          fit="cover"
        />
        <div
          v-else
          class="flex h-full items-center justify-center px-4 text-center text-sm text-[#6b5648]"
        >
          {{ $t("layout.catalog.imageFallback") }}
        </div>
      </div>
      <div class="flex flex-1 flex-col gap-4 px-5 py-5">
        <p
          v-if="product.manufacturer?.name"
          class="text-xs uppercase tracking-[0.24em] text-[#8a7261]"
        >
          {{ product.manufacturer.name }}
        </p>
        <h2 class="text-xl font-semibold leading-snug text-[#2f2218]">
          {{ productName }}
        </h2>
        <div class="mt-auto flex items-center gap-2 text-base font-semibold text-[#2f2218]">
          <span v-if="isRangePrice" class="text-sm font-normal text-[#6b5648]">
            {{ $t("product.price.from") }}
          </span>
          <SharedPrice :value="product.calculatedPrice?.unitPrice" />
        </div>
      </div>
    </NuxtLink>
    <div class="px-5 pb-5">
      <FormBaseButton
        class="w-full"
        :disabled="addingProduct || !isAvailable"
        @click="handleAddToCart"
        :label="isAvailable ? $t('product.addToCart') : $t('product.availability.outOfStock')"
      />
    </div>
  </article>
</template>
