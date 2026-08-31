<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { users } from '../data/chat'
</script>

<template>
  <div class="flex min-h-full flex-col">
    <header
      class="sticky top-0 z-10 bg-base-100/95 px-4 pb-3 pt-[calc(env(safe-area-inset-top)+0.75rem)] backdrop-blur"
    >
      <p class="text-center text-lg font-bold">联系人</p>
    </header>

    <ul class="flex-1 bg-base-100">
      <li v-for="user in users" :key="user.id">
        <RouterLink
          :to="`/users/${user.id}`"
          class="flex cursor-pointer items-center gap-3 px-4 pt-3 transition-colors duration-200 active:bg-base-200"
        >
          <div class="avatar avatar-placeholder">
            <div class="w-12 rounded-full" :class="user.color">
              <span class="text-lg font-semibold">{{ user.name.charAt(0) }}</span>
            </div>
          </div>

          <div class="min-w-0 flex-1">
            <div class="flex min-h-13 items-center justify-between gap-2 pb-3">
              <div class="min-w-0">
                <p class="truncate font-medium">{{ user.name }}</p>
                <p class="mt-0.5 truncate text-sm text-base-content/60">
                  {{ user.online ? '在线' : user.bio }}
                </p>
              </div>
              <span
                class="h-2.5 w-2.5 shrink-0 rounded-full"
                :class="user.online ? 'bg-success' : 'bg-base-300'"
                :aria-label="user.online ? '在线' : '离线'"
              />
            </div>
            <div class="border-b border-base-200" />
          </div>
        </RouterLink>
      </li>
    </ul>
  </div>
</template>
