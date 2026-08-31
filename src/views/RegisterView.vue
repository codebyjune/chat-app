<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppLogo from '../components/auth/AppLogo.vue'
import BrandPanel from '../components/auth/BrandPanel.vue'
import RegisterForm, { type RegisterPayload } from '../components/auth/RegisterForm.vue'
import SocialAuth from '../components/auth/SocialAuth.vue'

function handleRegister(payload: RegisterPayload) {
  // TODO: 接入后端注册接口，成功后跳转到登录页
  console.log('register payload:', payload)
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
          <RegisterForm @submit="handleRegister" />
          <SocialAuth label="或者使用以下方式注册" />

          <p class="text-center text-sm text-base-content/60">
            已有账号？
            <RouterLink to="/login" class="link link-primary cursor-pointer">去登录</RouterLink>
          </p>
        </div>
      </div>
    </main>
  </div>
</template>
