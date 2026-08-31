<script setup lang="ts">
import { MessageCircle, User, Users } from '@lucide/vue'
import type { Component } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

interface TabItem {
  to: string
  label: string
  icon: Component
}

const route = useRoute()

const tabs: TabItem[] = [
  {
    to: '/chat',
    label: '对话',
    icon: MessageCircle,
  },
  {
    to: '/contacts',
    label: '联系人',
    icon: Users,
  },
  {
    to: '/me',
    label: '我的',
    icon: User,
  },
]

function isActive(to: string) {
  return route.path === to
}
</script>

<template>
  <nav class="shrink-0 bg-base-100 pb-[env(safe-area-inset-bottom)]">
    <div class="grid grid-cols-3">
      <RouterLink
        v-for="tab in tabs"
        :key="tab.to"
        :to="tab.to"
        :aria-current="isActive(tab.to) ? 'page' : undefined"
        class="flex min-h-14 flex-col items-center justify-center gap-1 text-xs transition-colors duration-200"
        :class="isActive(tab.to) ? 'font-medium text-primary' : 'text-base-content/40'"
      >
        <component :is="tab.icon" class="h-5 w-5" :stroke-width="2" aria-hidden="true" />
        <span>{{ tab.label }}</span>
      </RouterLink>
    </div>
  </nav>
</template>
