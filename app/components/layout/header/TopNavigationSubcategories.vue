<script setup lang="ts">
import { getCategoryRoute, getTranslatedProperty } from "@shopware/helpers";

const currentMenuPosition = defineModel<string | undefined>(
	"currentMenuPosition",
);
const { navigationElements } = useNavigation();
const localePath = useLocalePath();
const { formatLink } = useInternationalization(localePath);

const subcategories = computed(() => {
	return (
		navigationElements.value?.find(
			(element) => element.id === currentMenuPosition.value,
		)?.children ?? []
	);
});
</script>
<template>
  <div v-if="subcategories.length" class="columns-3 items-start py-6">
    <div
      class="mb-8 break-inside-avoid-column rounded-[1.25rem] bg-white/70 p-4"
      v-for="subcategory in subcategories"
      :key="subcategory.id"
    >
      <NuxtLink
        class="mb-3 block"
        role="menuitem"
        :target="
          subcategory.externalLink || subcategory.linkNewTab ? '_blank' : ''
        "
        :to="formatLink(getCategoryRoute(subcategory))"
        @click="currentMenuPosition = undefined"
      >
        <div class="flex items-center gap-1 text-sm font-semibold uppercase tracking-[0.18em] text-[#7a5c47]">
          {{ subcategory.name }}
          <Icon
            v-if="subcategory.children.length"
            name="shopware:chevron-right-xxs"
            class="w-1.5"
          />
        </div>
      </NuxtLink>

      <ul v-if="subcategory.children.length" class="flex flex-col gap-3">
        <li v-for="child in subcategory.children" :key="child.id">
          <NuxtLink
            role="menuitem"
            :target="child.externalLink || child.linkNewTab ? '_blank' : ''"
            :to="formatLink(getCategoryRoute(child))"
            class="text-sm text-[#4b3a2f] transition hover:text-[#2f2218]"
            @click="currentMenuPosition = undefined"
          >
            <div>
              {{ child.name }}
            </div>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </div>
</template>
