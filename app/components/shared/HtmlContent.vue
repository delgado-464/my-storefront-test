<script setup lang="ts">
defineOptions({
	inheritAttrs: false,
});

const props = defineProps<{
	content?: string | null;
}>();

const safeContent = computed(() =>
	typeof props.content === "string" ? props.content.trim() : "",
);
</script>

<template>
  <div
    v-if="safeContent"
    v-bind="$attrs"
    class="text-surface-on-surface-variant leading-7 [&_a]:text-brand-primary [&_a]:underline [&_h2]:mt-8 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:mt-6 [&_h3]:mb-3 [&_h3]:text-xl [&_h3]:font-semibold [&_li]:mb-2 [&_ol]:my-4 [&_ol]:pl-5 [&_p]:mb-4 [&_strong]:text-surface-on-surface [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-5"
    v-html="safeContent"
  />
</template>
