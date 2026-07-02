<script setup lang="ts">
defineProps<{
	currentLanguageLabel: string;
	languages: {
		id: string;
		label: string;
	}[];
}>();

defineSlots<{
	menu(): unknown;
}>();

const emit = defineEmits<{
	onLanguageChangeHandler: [string];
}>();

const languagesListVisibility = ref(false);
</script>
<template>
  <div class="bg-[#2f2218] py-2 text-[#f6f1ea]">
    <div
      class="container mx-auto flex items-center justify-between gap-4 px-6 text-sm sm:px-0"
    >
      <div class="relative flex items-center">
        <div
          @click="languagesListVisibility = !languagesListVisibility"
          class="flex cursor-pointer items-center gap-3 text-[#f6f1ea]/85 transition hover:text-[#f6f1ea]"
        >
          <Icon size="1.5rem" name="material-symbols:language" />
          <span>{{ currentLanguageLabel }}</span>
        </div>

        <ul
          v-show="languagesListVisibility"
          class="absolute top-8 z-20 w-full cursor-pointer rounded-2xl bg-[#2f2218] p-3 shadow-lg"
        >
          <li
            v-for="language in languages"
            :key="language.id"
            @click="emit('onLanguageChangeHandler', language.id)"
            class="rounded-xl px-2 py-1 transition hover:bg-white/10"
          >
            {{ language.label }}
          </li>
        </ul>
      </div>
      <menu>
        <slot name="menu" />
      </menu>
    </div>
  </div>
</template>
