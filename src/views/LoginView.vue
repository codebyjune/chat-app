<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppLogo from '../components/auth/AppLogo.vue'
import BrandPanel from '../components/auth/BrandPanel.vue'
import LoginForm, { type LoginPayload } from '../components/login/LoginForm.vue'
import SocialAuth from '../components/auth/SocialAuth.vue'

function handleLogin(payload: LoginPayload) {
  // TODO: 接入后端认证，登录成功后跳转到首页
  console.log('login payload:', payload)
}
</script>

<template>
  <div class="flex min-h-dvh bg-base-200 pt-[env(safe-area-inset-top)]">
    <BrandPanel />

    <main
      class="flex w-full flex-1 flex-col items-center px-4 pb-[calc(env(safe-area-inset-bottom)+3rem)] pt-10 sm:px-6 lg:justify-center lg:pt-0"
    >
      <div class="mb-6 flex items-center gap-2 text-lg font-bold lg:hidden">
        <AppLogo class="text-primary" />
        Chat
      </div>

      <div class="card w-full max-w-md border border-base-200 bg-base-100">
        <div class="card-body gap-6">
          <LoginForm @submit="handleLogin" />
          <SocialAuth />

          <p class="text-center text-sm text-base-content/60">
            还没有账号？
            <RouterLink to="/register" class="link link-primary cursor-pointer">注册</RouterLink>
          </p>
        </div>
      </div>
    </main>
  </div>
</template>
