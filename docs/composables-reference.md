# Shopware Composables — Full API Reference

This document covers the complete API of all Shopware composables available in this project.
All composables are **auto-imported** — no import statements needed.

---

## useCart()

Manages the shopping cart state.

```typescript
const {
  refreshCart,       // () => Promise<void> — fetch/create cart from API
  addProduct,        // (params: { id: string; quantity?: number }) => Promise<void>
  removeItem,        // (lineItem: LineItem) => Promise<void>
  changeProductQuantity, // (lineItem: LineItem, quantity: number) => Promise<void>
  addPromotionCode,  // (code: string) => Promise<void>
  cart,              // Ref<Cart> — reactive cart object
  cartItems,         // ComputedRef<LineItem[]> — line items
  totalPrice,        // ComputedRef<number> — cart total
  subtotal,          // ComputedRef<number> — subtotal before shipping
  shippingTotal,     // ComputedRef<number> — shipping costs
  count,             // ComputedRef<number> — total item count
  cartErrors,        // ComputedRef<CartError[]> — validation errors
  isCartLoading,     // Ref<boolean>
} = useCart();
```

**Important**: Call `refreshCart()` inside `onMounted()`, never during SSR.

```vue
<script setup lang="ts">
const { refreshCart, cartItems, totalPrice } = useCart();
onMounted(() => { refreshCart(); });
</script>
```

---

## useAddToCart(product)

Simplified add-to-cart for a single product.

```typescript
const { addToCart, quantity, isAdding } = useAddToCart(product);
// quantity: Ref<number> — default 1
// addToCart: () => Promise<void>
// isAdding: Ref<boolean>
```

---

## useCartItem(lineItem)

Operations on a single cart line item.

```typescript
const {
  changeItemQuantity, // (qty: number) => Promise<void>
  removeItem,         // () => Promise<void>
  itemQuantity,       // Ref<number>
  itemTotalPrice,     // ComputedRef<number>
  itemOptions,        // ComputedRef<PropertyGroupOption[]>
  isPromotion,        // ComputedRef<boolean>
} = useCartItem(lineItem);
```

---

## useProduct(product?, configurator?)

Product context within a detail page.

```typescript
const {
  product,           // Ref<Product>
  configurator,      // Ref<PropertyGroup[]> — variant options
  changeVariant,     // (options: Record<string, string>) => Promise<void>
} = useProduct(initialProduct, initialConfigurator);
```

---

## useProductSearch()

Fetch a product by ID.

```typescript
const { search, product, loading } = useProductSearch();
const response = await search(productId);
// response.product — Product object
// response.configurator — variant configurator data (if applicable)
```

---

## useProductSearchSuggest()

Autocomplete search suggestions.

```typescript
const { searchTerm, search, getProducts, getTotal, loading } = useProductSearchSuggest();
searchTerm.value = "shirt";
await search();
// getProducts.value — Product[] results
// getTotal.value — total count
```

---

## useProductPrice(product)

Price display logic respecting tier prices, list prices, and currency.

```typescript
const {
  price,             // ComputedRef<CalculatedPrice>
  totalPrice,        // ComputedRef<number>
  unitPrice,         // ComputedRef<number>
  displayFrom,       // ComputedRef<boolean> — show "from" prefix
  displayFromVariants, // ComputedRef<boolean>
  isListPrice,       // ComputedRef<boolean> — has strikethrough price
  listPrice,         // ComputedRef<number|undefined>
  tierPrices,        // ComputedRef<TierPrice[]>
} = useProductPrice(product);
```

---

## useProductConfigurator()

Variant selection (e.g., color, size).

```typescript
const {
  handleChange,      // (attribute: string, option: string) => Promise<void>
  findVariantForSelectedOptions, // (options) => Promise<Product|undefined>
  isLoadingOptions,  // Ref<boolean>
  getOptionGroups,   // ComputedRef<PropertyGroup[]>
  getSelectedOptions, // ComputedRef<Record<string, string>>
} = useProductConfigurator();
```

---

## useListing(listingType?)

Product listing with filtering, sorting, pagination.

```typescript
const {
  search,            // (criteria: Partial<Criteria>) => Promise<void>
  getElements,       // ComputedRef<Product[]>
  getTotal,          // ComputedRef<number>
  getCurrentPage,    // ComputedRef<number>
  getTotalPagesCount, // ComputedRef<number>
  getSortingOrders,  // ComputedRef<ProductSorting[]>
  getCurrentSortingOrder, // ComputedRef<string>
  changeCurrentSortingOrder, // (order: string) => Promise<void>
  changeCurrentPage, // (page: number) => Promise<void>
  getCurrentFilters, // ComputedRef<ListingFilter[]>
  setCurrentFilters, // (filters: Record<string, unknown>) => Promise<void>
  loading,           // Ref<boolean>
  loadMore,          // () => Promise<void> — infinite scroll
} = useListing({ listingType: "categoryListing" });
// listingType: "categoryListing" | "productSearchListing"
```

---

## useNavigation(params?)

Load navigation trees.

```typescript
const { navigationElements, loadNavigation } = useNavigation({
  type: "main-navigation",  // "main-navigation" | "footer-navigation" | "service-navigation"
  depth: 2,
});
// navigationElements: Ref<Category[]>
```

---

## useNavigationContext()

Resolves the current route's Shopware entity.

```typescript
const { routeName, foreignKey } = useNavigationContext();
// routeName: "frontend.navigation.page" | "frontend.detail.page" | "frontend.landing.page"
// foreignKey: string — entity ID (category ID, product ID, or landing page ID)
```

---

## useNavigationSearch()

Resolve a URL path to a Shopware route.

```typescript
const { resolvePath } = useNavigationSearch();
const result = await resolvePath("/my-category/my-product");
// result: { routeName: string, foreignKey: string }
```

---

## useBreadcrumbs(newBreadcrumbs?)

Breadcrumb management.

```typescript
const { breadcrumbs, clearBreadcrumbs } = useBreadcrumbs();
// breadcrumbs: ComputedRef<Breadcrumb[]>
// Each: { name: string, path: string }
```

---

## useUser()

Customer authentication and profile.

```typescript
const {
  login,             // (params: { username: string; password: string }) => Promise<void>
  register,          // (params: CustomerRegistrationParams) => Promise<void>
  logout,            // () => Promise<void>
  refreshUser,       // () => Promise<void>
  updatePersonalInfo, // (params) => Promise<void>
  updateEmail,       // (params) => Promise<void>
  user,              // Ref<Customer|undefined>
  isLoggedIn,        // ComputedRef<boolean>
  isCustomerSession, // ComputedRef<boolean>
  isGuestSession,    // ComputedRef<boolean>
  loading,           // Ref<boolean>
  errors,            // Ref<ApiError[]>
} = useUser();
```

---

## useAddress()

Customer address management.

```typescript
const {
  createCustomerAddress, // (address: CustomerAddress) => Promise<void>
  updateCustomerAddress, // (address: CustomerAddress) => Promise<void>
  deleteCustomerAddress, // (addressId: string) => Promise<void>
  setDefaultCustomerBillingAddress,  // (addressId: string) => Promise<void>
  setDefaultCustomerShippingAddress, // (addressId: string) => Promise<void>
  customerAddresses, // Ref<CustomerAddress[]>
  loading,           // Ref<boolean>
} = useAddress();
```

---

## useCheckout()

Checkout process management.

```typescript
const {
  getShippingMethods,  // () => Promise<ShippingMethod[]>
  getPaymentMethods,   // () => Promise<PaymentMethod[]>
  setShippingMethod,   // (method: { id: string }) => Promise<void>
  setPaymentMethod,    // (method: { id: string }) => Promise<void>
  createOrder,         // (params?) => Promise<Order>
  shippingMethods,     // Ref<ShippingMethod[]>
  paymentMethods,      // Ref<PaymentMethod[]>
  selectedShippingMethod, // ComputedRef<ShippingMethod>
  selectedPaymentMethod,  // ComputedRef<PaymentMethod>
} = useCheckout();
```

**Important**: Always fetch shipping/payment methods fresh — never cache them.

---

## useCustomerOrders()

Order history for logged-in customers.

```typescript
const {
  getCustomerOrders,   // (params?: Criteria) => Promise<void>
  orders,              // Ref<Order[]>
  totalPages,          // Ref<number>
  currentPage,         // Ref<number>
  changeCurrentPage,   // (page: number) => Promise<void>
  loading,             // Ref<boolean>
} = useCustomerOrders();
```

---

## useOrderDetails(orderId)

Single order detail view.

```typescript
const {
  order,               // Ref<Order>
  loading,             // Ref<boolean>
  loadOrderDetails,    // () => Promise<void>
  handlePayment,       // () => Promise<void> — redirect to payment
  cancelOrder,         // () => Promise<void>
  changePaymentMethod, // (paymentMethodId: string) => Promise<void>
} = useOrderDetails(orderId);
```

---

## useSessionContext()

Current session context (language, currency, etc.).

```typescript
const {
  sessionContext,       // Ref<SessionContext>
  selectedShippingMethod, // ComputedRef<ShippingMethod>
  selectedPaymentMethod,  // ComputedRef<PaymentMethod>
  selectedShippingAddress, // ComputedRef<CustomerAddress>
  selectedBillingAddress,  // ComputedRef<CustomerAddress>
  currency,             // ComputedRef<Currency>
  countryId,            // ComputedRef<string>
  languageId,           // ComputedRef<string>
  setLanguage,          // (languageId: string) => Promise<void>
  setCurrency,          // (currencyId: string) => Promise<void>
  setCountry,           // (countryId: string) => Promise<void>
  setShippingMethod,    // (method: { id: string }) => Promise<void>
  setPaymentMethod,     // (method: { id: string }) => Promise<void>
  setAddress,           // (address: Partial<CustomerAddress>) => Promise<void>
  refreshSessionContext, // () => Promise<void>
} = useSessionContext();
```

---

## useShopwareContext()

Access the API client directly.

```typescript
const { apiClient } = useShopwareContext();
// Use for direct API calls:
const result = await apiClient.invoke("readProduct post /product", {
  body: { limit: 10, filter: [{ type: "equals", field: "active", value: true }] },
});
```

---

## useWishlist()

Wishlist management (delegates to local or synced).

```typescript
const {
  addToWishlist,       // (productId: string) => Promise<void>
  removeFromWishlist,  // (productId: string) => Promise<void>
  isInWishlist,        // (productId: string) => boolean
  items,               // ComputedRef<string[]> — product IDs
  count,               // ComputedRef<number>
} = useWishlist();
```

---

## useCountries()

Load countries for address forms.

```typescript
const { getCountries, countries, loading } = useCountries();
// countries: Ref<Country[]>
```

---

## useSalutations()

Load salutations for forms.

```typescript
const { getSalutations, salutations, loading } = useSalutations();
// salutations: Ref<Salutation[]>
```

---

## useNotifications()

Toast notification system.

```typescript
const {
  pushSuccess,   // (message: string) => void
  pushError,     // (message: string) => void
  pushWarning,   // (message: string) => void
  pushInfo,      // (message: string) => void
  removeOne,     // (id: number) => void
  removeAll,     // () => void
  notifications, // Ref<Notification[]>
} = useNotifications();
```

---

## useInternationalization()

Language switching.

```typescript
const {
  availableLanguages,  // ComputedRef<Language[]>
  currentLanguage,     // ComputedRef<Language>
  changeLanguage,      // (languageId: string) => Promise<void>
  getAvailableLanguages, // () => Promise<void>
} = useInternationalization();
```

---

## usePrice()

Format prices according to current currency.

```typescript
const { getFormattedPrice } = usePrice();
const formatted = getFormattedPrice(29.99); // "29,99 EUR" (locale-dependent)
```

---

## useLandingSearch()

Fetch a landing page by ID.

```typescript
const { search, landing } = useLandingSearch();
await search(landingPageId);
// landing.value — LandingPage entity
```

---

## useCategorySearch()

Fetch a category by ID.

```typescript
const { search, category } = useCategorySearch();
await search(categoryId);
// category.value — Category entity with listing data
```
