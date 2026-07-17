<script setup lang="ts">
import NavigationMinimalHeaderAdapter from "~/components/storefront-studio/navigation/minimal-header/shopware-adapter.vue";

const route = useRoute();
const router = useRouter();

const miniCartActive = ref(false);
const searchActive = ref(false);
const searchText = ref("");
const rootRef = ref<HTMLElement | null>(null);

// MiniCart uses its own onClickOutside (firing on pointerdown), which races
// with the cart icon's click handler: pointerdown closes the cart, then the
// subsequent click would re-open it. This timestamp blocks that reopen.
let lastCloseAt = 0;
const REOPEN_GUARD_MS = 200;

function closeOverlays() {
	if (miniCartActive.value) lastCloseAt = Date.now();
	miniCartActive.value = false;
	searchActive.value = false;
}

function toggleMiniCart() {
	if (miniCartActive.value) {
		miniCartActive.value = false;
		lastCloseAt = Date.now();
		return;
	}
	if (Date.now() - lastCloseAt < REOPEN_GUARD_MS) return;
	searchActive.value = false;
	miniCartActive.value = true;
}

function closeMiniCart() {
	if (miniCartActive.value) lastCloseAt = Date.now();
	miniCartActive.value = false;
}

// Header components with an inline search input must not emit `openSearch`;
// when they do (i.e. button-driven headers), this toggles the popover.
function toggleSearch() {
	if (searchActive.value) {
		searchActive.value = false;
		return;
	}
	miniCartActive.value = false;
	searchActive.value = true;
}

function closeSearch() {
	searchActive.value = false;
}

function submitSearch() {
	const term = searchText.value.trim();
	if (!term) return;
	searchActive.value = false;
	void router.push({
		path: "/search",
		query: { search: term },
	});
}

function onDocumentPointerDown(event: MouseEvent) {
	if (!miniCartActive.value && !searchActive.value) return;
	const target = event.target as Node | null;
	if (target && rootRef.value && rootRef.value.contains(target)) return;
	closeOverlays();
}

onMounted(() => {
	document.addEventListener("pointerdown", onDocumentPointerDown);
});

onBeforeUnmount(() => {
	document.removeEventListener("pointerdown", onDocumentPointerDown);
});

watch(
	() => route.fullPath,
	() => closeOverlays(),
);

const headerFields = {
  "links": [
    "Home",
    "Collections",
    "About",
    "Contact"
  ],
  "brand": "Studio Berlin",
  "bagCount": "0"
} satisfies Record<string, unknown>;
</script>

<template>
  <div ref="rootRef" class="storefront-studio-header" @keydown.esc="closeOverlays">
    <div data-storefront-builder-component="true" data-route-id="header" data-component-index="0" data-component-type="navigation/minimal-header" data-kind="chrome-header">
      <NavigationMinimalHeaderAdapter v-bind="headerFields" @open-cart="toggleMiniCart" @open-search="toggleSearch" />
    </div>
    <ClientOnly>
      <Transition
        enter-active-class="transition ease-out duration-150"
        enter-from-class="opacity-0 translate-y-[-4px]"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition ease-in duration-100"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-[-4px]"
      >
        <form
          v-if="searchActive"
          class="storefront-studio-header__search"
          role="search"
          @submit.prevent="submitSearch"
        >
          <Icon name="shopware:search-s" class="storefront-studio-header__search-icon" />
          <input
            id="storefront-studio-header-search"
            v-model="searchText"
            type="search"
            autocomplete="search"
            class="storefront-studio-header__search-input"
            :placeholder="$t('search.placeholder')"
          />
          <button
            type="button"
            class="storefront-studio-header__search-close"
            :aria-label="$t('close')"
            @click="closeSearch"
          >
            <Icon name="shopware:times-s" class="storefront-studio-header__search-close-icon" />
          </button>
        </form>
      </Transition>

      <Transition
        enter-active-class="transition ease-out duration-150"
        enter-from-class="opacity-0 translate-y-[-4px]"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition ease-in duration-100"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-[-4px]"
      >
        <LayoutMiniCart
          v-if="miniCartActive"
          class="storefront-studio-header__mini-cart"
          @closeMiniCart="closeMiniCart"
        />
      </Transition>
    </ClientOnly>
  </div>
</template>

<style scoped>
.storefront-studio-header {
  position: relative;
  z-index: 50;
}

.storefront-studio-header__search,
.storefront-studio-header__mini-cart {
  position: absolute;
  top: calc(100% + 8px);
  right: clamp(16px, 4vw, 48px);
}

.storefront-studio-header__search {
  z-index: 30;
  display: flex;
  align-items: center;
  gap: 8px;
  width: min(460px, calc(100vw - 32px));
  padding: 10px 12px;
  border: 1px solid var(--sf-color-line, #dedede);
  border-radius: 999px;
  background: var(--sf-color-bg, #fff);
  box-shadow: 0 18px 48px rgba(15, 23, 42, 0.14);
}

.storefront-studio-header__search-icon {
  width: 18px;
  height: 18px;
  color: var(--sf-color-fg, #111);
  flex: 0 0 auto;
}

.storefront-studio-header__search-input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  font: inherit;
  color: var(--sf-color-fg, #111);
}

.storefront-studio-header__search-input::-webkit-search-cancel-button {
  display: none;
}

.storefront-studio-header__search-close {
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 999px;
  display: inline-grid;
  place-items: center;
  flex: 0 0 auto;
  cursor: pointer;
  background: transparent;
  color: var(--sf-color-fg, #111);
}

.storefront-studio-header__search-close:hover {
  background: var(--sf-color-surface, #f4f4f4);
}

.storefront-studio-header__search-close-icon {
  width: 12px;
  height: 12px;
}

.storefront-studio-header__mini-cart {
  z-index: 30;
  width: min(480px, calc(100vw - 32px));
  /* 100% in max-height resolves to the containing block (rootRef) height,
     which equals the header bar — the absolutely positioned cart drawer
     itself doesn't contribute. 8px matches the top offset above. */
  max-height: calc(100vh - 100% - 8px);
  overflow-y: auto;
  overscroll-behavior: contain;
}
</style>
