<script setup lang="ts">
import { getCategoryRoute, getTranslatedProperty } from "@shopware/helpers";

const currentMenuPosition = defineModel<string | undefined>(
	"currentMenuPosition",
);

const { navigationElements } = useNavigation();

const localePath = useLocalePath();
const { formatLink } = useInternationalization(localePath);

const route = useRoute();
</script>

<template>
  <nav :aria-label="$t('layout.ariaLabels.mainNavigation')">
    <ul role="menubar" class="flex gap-8">
      <li
        v-for="(navigationElement, index) in navigationElements"
        :key="navigationElement.id"
        role="none"
        class="border-b border-transparent text-[#4b3a2f] transition hover:border-[#2f2218] has-[.router-link-active]:border-[#2f2218]"
        @mouseover="currentMenuPosition = navigationElement.id"
        @focusin="currentMenuPosition = navigationElement.id"
      >
        <NuxtLink
          role="menuitem"
          :aria-haspopup="navigationElement.children?.length ? 'true' : undefined"
          :aria-expanded="
            navigationElement.children?.length
              ? currentMenuPosition === navigationElement.id
              : undefined
          "
          :target="
            navigationElement.externalLink || navigationElement.linkNewTab
              ? '_blank'
              : ''
          "
          :to="formatLink(getCategoryRoute(navigationElement))"
          class="block py-2 text-sm font-semibold uppercase tracking-[0.18em]"
          @click="currentMenuPosition = undefined"
        >
          {{ getTranslatedProperty(navigationElement, "name") }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
