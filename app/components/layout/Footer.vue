<script setup lang="ts">
import { getCategoryRoute, getTranslatedProperty } from "@shopware/helpers";

const { navigationElements } = useNavigation({ type: "footer-navigation" });
const localePath = useLocalePath();
const { formatLink } = useInternationalization(localePath);
const appBaseURL = useRuntimeConfig().app.baseURL;
const footerLogoSrc = `${appBaseURL}logo-white.svg`;
</script>

<template>
  <footer class="mt-16 bg-[#201a17] text-[#f6f1ea]">
    <div class="container mx-auto grid gap-10 px-6 py-12 sm:px-0">
      <div class="grid gap-8 border-b border-white/10 pb-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div class="max-w-2xl">
          <p class="text-xs uppercase tracking-[0.3em] text-white/45">
            {{ $t("layout.footer.editorialLabel") }}
          </p>
          <h2 class="mt-3 text-3xl font-semibold leading-tight text-[#f6f1ea] lg:text-4xl">
            {{ $t("layout.footer.editorialTitle") }}
          </h2>
          <p class="mt-4 max-w-xl text-base leading-7 text-white/65">
            {{ $t("layout.footer.editorialDescription") }}
          </p>
        </div>

        <div class="grid gap-3 sm:grid-cols-3">
          <div
            v-for="key in ['curated', 'delivery', 'support']"
            :key="key"
            class="rounded-[1.25rem] border border-white/10 bg-white/5 p-4"
          >
            <p class="text-xs uppercase tracking-[0.24em] text-white/45">
              {{ $t(`layout.footer.highlights.${key}.title`) }}
            </p>
            <p class="mt-2 text-sm leading-6 text-[#f6f1ea]">
              {{ $t(`layout.footer.highlights.${key}.description`) }}
            </p>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        <NuxtLink :to="formatLink(`/`)">
          <img
            class="h-16 sm:h-20"
            :src="footerLogoSrc"
            alt="logo of the shop"
          />
        </NuxtLink>

        <div
          class="flex flex-col gap-4"
          v-for="navigationElement in navigationElements"
          :key="navigationElement.id"
        >
          <div class="text-sm font-semibold uppercase tracking-[0.18em] text-white/55">
            {{ getTranslatedProperty(navigationElement, "name") }}
          </div>
          <template v-if="navigationElement.childCount > 0">
            <ul class="list-none flex flex-col gap-2">
              <li
                v-for="navigationChild in navigationElement.children"
                :key="navigationChild.id"
              >
                <NuxtLink
                  :target="
                    navigationChild.externalLink || navigationChild.linkNewTab
                      ? '_blank'
                      : ''
                  "
                  :to="formatLink(getCategoryRoute(navigationChild))"
                  class="text-sm text-white/72 transition hover:text-white"
                >
                  {{ getTranslatedProperty(navigationChild, "name") }}
                </NuxtLink>
              </li>
            </ul>
          </template>
        </div>

        <LayoutFooterNewsletterBox class="col-span-1 sm:col-span-2 md:col-span-1" />
      </div>

      <div class="border-t border-white/10 pt-5 text-sm text-white/45">
        {{ $t("layout.footer.closingNote") }}
      </div>
    </div>
  </footer>
</template>
