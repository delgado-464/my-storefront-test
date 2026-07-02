# CFE Architecture Patterns & Recipes

Common patterns, recipes, and anti-patterns for Shopware Composable Frontends.

---

## 1. SEO URL Resolution (Catch-All Route)

The `app/pages/[...all].vue` page handles all Shopware SEO URLs dynamically:

```vue
<script setup lang="ts">
const route = useRoute();
const { resolvePath } = useNavigationSearch();
const { data } = await useAsyncData("seoResolve" + route.path, async () => {
  return resolvePath(route.path as string);
});

const routeName = computed(() => data.value?.routeName);
const foreignKey = computed(() => data.value?.foreignKey);
</script>

<template>
  <FrontendNavigationPage v-if="routeName === 'frontend.navigation.page'" :navigation-id="foreignKey" />
  <FrontendDetailPage v-else-if="routeName === 'frontend.detail.page'" :product-id="foreignKey" />
  <FrontendLandingPage v-else-if="routeName === 'frontend.landing.page'" :landing-page-id="foreignKey" />
</template>
```

---

## 2. Product Detail Page

```vue
<script setup lang="ts">
const props = defineProps<{ productId: string }>();
const { search } = useProductSearch();

const { data } = await useAsyncData("product-" + props.productId, async () => {
  return search(props.productId);
});

const { product } = useProduct(data.value?.product, data.value?.configurator);
</script>

<template>
  <div v-if="product">
    <h1>{{ getProductName({ product }) }}</h1>
    <NuxtImg :src="getMainImageUrl(product)" :alt="getProductName({ product })" />
  </div>
</template>
```

---

## 3. Category Listing Page

```vue
<script setup lang="ts">
const props = defineProps<{ navigationId: string }>();
const { search: searchCategory, category } = useCategorySearch();

await searchCategory(props.navigationId);

const { getElements, search, getCurrentPage, getTotalPagesCount, changeCurrentPage } = useListing({
  listingType: "categoryListing",
});
</script>

<template>
  <div>
    <h1>{{ category?.translated?.name }}</h1>
    <!-- Product grid -->
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <ProductCard v-for="product in getElements" :key="product.id" :product="product" />
    </div>
    <!-- Pagination -->
    <Pagination
      :current-page="getCurrentPage"
      :total-pages="getTotalPagesCount"
      @change="changeCurrentPage"
    />
  </div>
</template>
```

---

## 4. Add to Cart

```vue
<script setup lang="ts">
const props = defineProps<{ product: Product }>();
const { addToCart, quantity, isAdding } = useAddToCart(props.product);
const { pushSuccess } = useNotifications();

async function handleAddToCart() {
  await addToCart();
  pushSuccess(`${getProductName({ product: props.product })} added to cart`);
}
</script>

<template>
  <div class="flex items-center gap-2">
    <QuantitySelect v-model="quantity" />
    <BaseButton :loading="isAdding" @click="handleAddToCart">
      {{ $t("product.addToCart") }}
    </BaseButton>
  </div>
</template>
```

---

## 5. Checkout Flow

```vue
<script setup lang="ts">
const { refreshCart, cartItems, totalPrice } = useCart();
const {
  getShippingMethods, getPaymentMethods,
  setShippingMethod, setPaymentMethod, createOrder,
} = useCheckout();

onMounted(async () => {
  await refreshCart();
  await Promise.all([getShippingMethods(), getPaymentMethods()]);
});

async function placeOrder() {
  const order = await createOrder();
  await navigateTo(`/checkout/success/${order.id}`);
}
</script>
```

---

## 6. User Login

```vue
<script setup lang="ts">
const { login, isLoggedIn, errors } = useUser();

const form = reactive({ username: "", password: "" });

async function handleLogin() {
  await login({ username: form.username, password: form.password });
  if (isLoggedIn.value) {
    await navigateTo("/account");
  }
}
</script>
```

---

## 7. Navigation Menu

```vue
<script setup lang="ts">
const { navigationElements, loadNavigation } = useNavigation({ type: "main-navigation", depth: 2 });
await loadNavigation();
</script>

<template>
  <nav>
    <ul class="flex gap-4">
      <li v-for="item in navigationElements" :key="item.id">
        <NuxtLink :to="getCategoryUrl(item)">
          {{ item.translated?.name }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
```

---

## 8. Direct API Calls (for endpoints without composables)

```typescript
const { apiClient } = useShopwareContext();

// Contact form
await apiClient.invoke("sendContactMail post /contact-form", {
  body: {
    salutationId: "...",
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    subject: "Question",
    comment: "My message",
  },
});

// Newsletter subscription
await apiClient.invoke("subscribeToNewsletter post /newsletter/subscribe", {
  body: { email: "john@example.com", option: "subscribe" },
});
```

---

## Anti-Patterns — Do NOT Do This

### Never calculate prices client-side
```typescript
// BAD — prices come from the backend, never calculate yourself
const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

// GOOD — use the cart's calculated total
const { totalPrice } = useCart();
```

### Never call cart during SSR
```typescript
// BAD — causes hydration mismatch
const { refreshCart } = useCart();
await refreshCart(); // runs on server AND client

// GOOD — only on client
onMounted(() => { refreshCart(); });
```

### Never cache payment/shipping methods
```typescript
// BAD — methods can change based on cart contents
const methods = useState("cachedMethods", () => null);

// GOOD — always fetch fresh
const { getPaymentMethods } = useCheckout();
onMounted(() => { getPaymentMethods(); });
```

### Never use raw `<a>` for internal links
```html
<!-- BAD -->
<a href="/account">My Account</a>

<!-- GOOD -->
<NuxtLink to="/account">{{ $t("nav.myAccount") }}</NuxtLink>
```

### Never hardcode strings — use i18n
```html
<!-- BAD -->
<button>Add to cart</button>

<!-- GOOD -->
<button>{{ $t("product.addToCart") }}</button>
```

### Never use `<img>` — use `<NuxtImg>`
```html
<!-- BAD -->
<img :src="imageUrl" />

<!-- GOOD -->
<NuxtImg :src="imageUrl" :alt="altText" width="400" height="400" />
```

---

## Store API Criteria Pattern

When making direct API calls, use the Shopware Criteria format:

```typescript
const { apiClient } = useShopwareContext();

const response = await apiClient.invoke("readProduct post /product", {
  body: {
    limit: 10,
    page: 1,
    filter: [
      { type: "equals", field: "active", value: true },
      { type: "range", field: "price", parameters: { gte: 10, lte: 100 } },
      { type: "contains", field: "name", value: "shirt" },
    ],
    sort: [
      { field: "price", order: "ASC" },
    ],
    associations: {
      media: {},
      manufacturer: {},
    },
    includes: {
      product: ["id", "name", "price", "cover", "manufacturer"],
    },
  },
});
```

### Filter Types
- `equals` — exact match: `{ type: "equals", field: "active", value: true }`
- `equalsAny` — in set: `{ type: "equalsAny", field: "id", value: ["id1", "id2"] }`
- `contains` — substring: `{ type: "contains", field: "name", value: "shirt" }`
- `range` — numeric range: `{ type: "range", field: "price", parameters: { gte: 10, lte: 100 } }`
- `prefix` — starts with: `{ type: "prefix", field: "name", value: "pre" }`
- `suffix` — ends with: `{ type: "suffix", field: "name", value: "fix" }`
- `not` — negation: `{ type: "not", operator: "and", queries: [...] }`
- `multi` — combine: `{ type: "multi", operator: "or", queries: [...] }`
