<script setup lang="ts">
import { Bell, ChevronRight, Info, ShieldCheck } from '@lucide/vue'
import type { Component } from 'vue'

interface MenuItem {
  label: string
  icon: Component
}

const menus: MenuItem[] = [
  {
    label: '账号与安全',
    icon: ShieldCheck,
  },
  {
    label: '通知设置',
    icon: Bell,
  },
  {
    label: '关于 Chat',
    icon: Info,
  },
]
</script>

<template>
  <div class="flex min-h-full flex-col">
    <header
      class="sticky top-0 z-10 border-b border-base-200 bg-base-100/95 px-4 pb-3 pt-[calc(env(safe-area-inset-top)+0.75rem)] backdrop-blur"
    >
      <p class="text-center text-lg font-bold">我的</p>
    </header>

    <div class="flex flex-1 flex-col gap-4 px-4 py-4">
      <div class="card border border-base-200 bg-base-100">
        <div class="card-body flex-row items-center gap-4">
          <div class="avatar avatar-placeholder">
            <div class="w-14 rounded-full bg-primary text-primary-content">
              <span class="text-xl font-semibold">J</span>
            </div>
          </div>
          <div class="min-w-0">
            <p class="text-lg font-bold">June</p>
            <p class="truncate text-sm text-base-content/60">ID: 10001 · 保持联系</p>
          </div>
        </div>
      </div>

      <ul class="card divide-y divide-base-200 border border-base-200 bg-base-100">
        <li v-for="menu in menus" :key="menu.label">
          <button
            type="button"
            class="flex min-h-13 w-full cursor-pointer items-center gap-3 px-4 text-sm transition-colors active:bg-base-200"
          >
            <component
              :is="menu.icon"
              class="h-5 w-5 shrink-0 text-base-content/60"
              :stroke-width="2"
              aria-hidden="true"
            />
            <span class="flex-1 text-left">{{ menu.label }}</span>
            <ChevronRight class="h-4 w-4 shrink-0 text-base-content/30" aria-hidden="true" />
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>
