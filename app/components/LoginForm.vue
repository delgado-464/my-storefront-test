<script lang="ts" setup>
import { useRegle } from "@regle/core";

type LoginForm = {
	username: string;
	password: string;
};

const model = ref<LoginForm>({
	username: "",
	password: "",
});

const { r$ } = useRegle(model, loginFormRules());

const emit = defineEmits<{
	submit: [LoginForm];
}>();

async function handleSubmit() {
	r$.$touch();
	const { valid } = await r$.$validate();

	if (valid) {
		emit("submit", model.value);
	}
}
</script>
<template>
  <form @submit.prevent="handleSubmit" class="gap-4 flex flex-col">
    <FormInputField
      id="username"
      v-model="model.username"
      autocomplete="username"
      type="email"
      :label="$t('loginForm.loginLabel')"
      :errorMessage="r$.username.$errors[0]"
    />
    <FormInputField
      id="password"
      v-model="model.password"
      autocomplete="current-password"
      type="password"
      :label="$t('loginForm.passwordLabel')"
      :errorMessage="r$.password.$errors[0]"
    />
    <FormBaseButton
      class="w-full mt-2"
      :label="$t('loginForm.submitButtonLabel')"
      type="submit"
    />
  </form>
</template>
