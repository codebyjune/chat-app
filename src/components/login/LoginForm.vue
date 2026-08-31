<script setup lang="ts">
import { ref } from 'vue'
import AppButton from '../ui/AppButton.vue'
import AppInput from '../ui/AppInput.vue'
import PasswordInput from '../ui/PasswordInput.vue'

export interface LoginPayload {
  email: string
  password: string
  remember: boolean
}

const emit = defineEmits<{ submit: [payload: LoginPayload] }>()

defineProps<{
  loading?: boolean
}>()

const email = ref('')
const password = ref('')
const remember = ref(false)

function onSubmit() {
  emit('submit', {
    email: email.value,
    password: password.value,
    remember: remember.value,
  })
}
</script>

<template>
  <form class="flex flex-col gap-4" @submit.prevent="onSubmit">
    <div class="flex flex-col gap-1">
      <h2 class="text-2xl font-bold">登录</h2>
      <p class="text-sm text-base-content/60">欢迎回来，请输入你的账号信息</p>
    </div>

    <AppInput
      id="email"
      v-model="email"
      label="邮箱"
      name="email"
      type="email"
      placeholder="you@example.com"
      autocomplete="email"
      inputmode="email"
      enterkeyhint="next"
      autocapitalize="none"
      autocorrect="off"
      required
    />

    <PasswordInput
      id="password"
      v-model="password"
      label="密码"
      name="password"
      placeholder="请输入密码"
      autocomplete="current-password"
      enterkeyhint="go"
      required
    />

    <div class="flex min-h-11 items-center justify-between gap-2 text-sm">
      <label class="flex min-h-11 cursor-pointer items-center gap-2 py-2">
        <input v-model="remember" type="checkbox" class="checkbox checkbox-sm" />
        <span class="text-base-content/70">记住我</span>
      </label>
      <a
        href="#"
        class="link link-primary flex min-h-11 cursor-pointer items-center py-2"
        @click.prevent
      >
        忘记密码？
      </a>
    </div>

    <AppButton type="submit" block :loading="loading">登录</AppButton>
  </form>
</template>
