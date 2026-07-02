<script setup lang="ts">
definePageMeta({
	layout: "default",
});

const { t } = useI18n();

useSeoMeta({
	title: () => t("account.loginPageTitle"),
});
</script>
<template>
  <div class="container mx-auto px-6 sm:px-4 my-10 md:my-20">
    <header class="max-w-5xl mx-auto mb-8">
      <p class="text-sm uppercase tracking-[0.22em] text-surface-on-surface-variant">
        {{ $t("account.menu.header") }}
      </p>
      <h1 class="mt-2 text-4xl font-semibold text-surface-on-surface">
        {{ $t("account.loginPageHeader") }}
      </h1>
    </header>
    <div
      class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-lg border border-outline-outline-variant bg-surface-surface shadow-sm"
    >
      <div
        class="p-6 md:p-10 lg:border-r border-outline-outline-variant flex flex-col justify-start"
      >
        <AccountLoginForm hide-sign-up />
      </div>

      <div
        class="p-6 md:p-10 border-t lg:border-t-0 border-outline-outline-variant bg-surface-surface-container-low"
        id="registration"
      >
        <AccountRegistrationForm />
      </div>
    </div>
  </div>
</template>
