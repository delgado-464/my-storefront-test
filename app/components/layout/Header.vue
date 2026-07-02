<script lang="ts" setup>
const { count: cartCount } = useCart();
const { count: wishlistCount } = useWishlist();
const { isLoggedIn } = useUser();
const { push } = useRouter();
const sideMenuController = useSideMenuModal();

const currentMenuPosition = ref<string | undefined>(undefined);

const mobileSearchActive = ref(false);
const searchText = ref("");

const miniCartActive = ref(false);
function toggleMiniCart() {
	miniCartActive.value = !miniCartActive.value;
}

const accountMenuActive = ref(false);
function toggleAccountMenu() {
	accountMenuActive.value = !accountMenuActive.value;
}

const localePath = useLocalePath();
const { formatLink } = useInternationalization(localePath);
const appBaseURL = useRuntimeConfig().app.baseURL;
const logoSrc = `${appBaseURL}logo.svg`;
const actionPillClass =
	"grid h-11 w-11 place-items-center rounded-full border border-black/10 bg-white/65 shadow-[0_8px_20px_rgba(47,34,24,0.08)] transition hover:border-black/20 hover:bg-white";

function toggleMobileSearch() {
	mobileSearchActive.value = !mobileSearchActive.value;
}

function handleMyAccountClick() {
	if (!isLoggedIn.value) {
		push(
			`${formatLink("/account/login")}?redirect=${encodeURIComponent(route.fullPath)}`,
		);
	} else {
		toggleAccountMenu();
	}
}

const route = useRoute();
watch(
	() => route.path,
	() => {
		miniCartActive.value = false;
		accountMenuActive.value = false;
	},
);
</script>

<template>
  <div>
    <div class="border-b border-black/5 bg-[#f6f1ea]/95 backdrop-blur">
      <div
        class="relative container mx-auto flex items-center justify-between gap-4 px-6 py-5 sm:grid sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:px-0"
      >
        <template v-if="!mobileSearchActive">
          <NuxtLink
            :to="formatLink('/')"
            class="flex shrink-0 items-center sm:justify-self-start"
          >
            <img class="h-16 sm:h-20" :src="logoSrc" alt="logo" />
          </NuxtLink>
          <LayoutHeaderSearch
            v-model="searchText"
            class="relative hidden min-w-0 w-full justify-self-center max-w-xl max-sm:hidden"
          />
          <div class="flex shrink-0 items-center gap-2 sm:justify-self-end">
            <LayoutHeaderSearchIcon
              @click="toggleMobileSearch"
              class="hidden max-sm:block"
            />
            <div class="relative">
              <FormIconButton
                type="ghost"
                @click="handleMyAccountClick"
                :class="actionPillClass"
                :aria-label="$t('layout.header.myAccount')"
              >
                <LayoutHeaderMyAccountIcon />
              </FormIconButton>
              <ClientOnly>
                <Transition
                  enter-active-class="transition ease-out duration-150"
                  enter-from-class="opacity-0"
                  enter-to-class="opacity-100"
                  leave-active-class="transition ease-in duration-100"
                  leave-from-class="opacity-100"
                  leave-to-class="opacity-0"
                >
                  <LayoutAccountMenu
                    v-if="accountMenuActive && isLoggedIn"
                    class="absolute top-full right-0 mt-2"
                    @closeAccountMenu="toggleAccountMenu"
                  />
                </Transition>
              </ClientOnly>
            </div>
            <ClientOnly>
              <NuxtLink
                :to="formatLink('/wishlist')"
                :class="actionPillClass"
                :aria-label="$t('wishlist.header')"
              >
                <LayoutHeaderWishlistIcon :counter="wishlistCount" />
              </NuxtLink>
              <template #fallback>
                <NuxtLink
                  :to="formatLink('/wishlist')"
                  :class="actionPillClass"
                  :aria-label="$t('wishlist.header')"
                >
                  <LayoutHeaderWishlistIcon :counter="0" />
                </NuxtLink>
              </template>
            </ClientOnly>

            <FormIconButton
              type="ghost"
              @click="toggleMiniCart"
              :class="actionPillClass"
              :aria-label="$t('layout.header.cart')"
            >
              <ClientOnly>
                <LayoutHeaderCartIcon :counter="cartCount" />
                <template #fallback>
                  <LayoutHeaderCartIcon :counter="0" />
                </template>
              </ClientOnly>
            </FormIconButton>

            <LayoutHeaderMobileMenuIcon
              class="hidden max-lg:block"
              @click="sideMenuController.open"
            />
          </div>
        </template>
        <template v-else>
          <LayoutHeaderSearch v-model="searchText" />
          <FormLinkButton
            class="border-b-1 border-b-solid border-b-brand-primary text-sm hover:border-none"
            @click="toggleMobileSearch"
            :label="$t('close')"
          />
        </template>

        <ClientOnly>
          <LayoutMiniCart
            v-if="miniCartActive"
            class="absolute top-full right-0"
            @closeMiniCart="toggleMiniCart"
          />
        </ClientOnly>
      </div>
    </div>
    <div
      class="relative border-b border-black/5 bg-[#f8f3ed] max-lg:hidden"
      @mouseleave="currentMenuPosition = undefined"
    >
      <LayoutHeaderTopNavigation
        class="container mx-auto px-6 py-4 sm:px-0"
        v-model:current-menu-position="currentMenuPosition"
      />
      <client-only>
        <div class="absolute z-10 w-full border-b border-black/5 bg-[#f8f3ed]/98 backdrop-blur">
          <LayoutHeaderTopNavigationSubcategories
            class="container mx-auto left-0 right-0"
            :current-menu-position="currentMenuPosition"
          />
        </div>
      </client-only>
    </div>
    <client-only>
      <LayoutSideMenu />
    </client-only>
  </div>
</template>
