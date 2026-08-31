<script setup lang="ts">
import { Check } from '@lucide/vue'
import AppLogo from './AppLogo.vue'

const features = ['实时同步团队消息', '跨设备无缝切换', '端到端加密保护']
</script>

<template>
  <div class="hidden flex-col justify-between gap-12 bg-primary px-12 py-10 text-primary-content lg:flex lg:w-1/2">
    <div class="flex items-center gap-2 text-xl font-bold">
      <AppLogo />
      Chat
    </div>

    <div class="flex flex-col gap-6">
      <h1 class="text-4xl font-bold leading-tight">把所有对话<br />放在一个地方</h1>
      <p class="max-w-md text-primary-content/80">
        登录后即可继续与你的团队沟通，消息、文件和决定都清晰可查。
      </p>
      <ul class="flex flex-col gap-3">
        <li v-for="feature in features" :key="feature" class="flex items-center gap-2 text-sm">
          <Check class="h-5 w-5 shrink-0" :stroke-width="2" aria-hidden="true" />
          {{ feature }}
        </li>
      </ul>
    </div>

    <p class="text-xs text-primary-content/60">© 2026 Chat. 保留所有权利。</p>
  </div>
</template>
