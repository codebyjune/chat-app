<script setup lang="ts">
import { ChevronLeft, MessageCircle } from '@lucide/vue'
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { conversationForUser, findUser } from '../data/chat'

const route = useRoute()
const router = useRouter()

const user = computed(() => findUser(String(route.params.id)))
const conversationId = computed(() =>
  user.value ? conversationForUser(user.value.id).id : '',
)
</script>

<template>
  <div
    v-if="user"
    class="flex min-h-dvh flex-col bg-base-200 pt-[env(safe-area-inset-top)]"
  >
    <header class="flex h-14 shrink-0 items-center gap-1 px-2">
      <button
        type="button"
        class="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors active:bg-base-200"
        aria-label="返回"
        @click="router.back()"
      >
        <ChevronLeft class="h-6 w-6" aria-hidden="true" />
      </button>
      <h1 class="text-base font-semibold">个人资料</h1>
    </header>

    <main class="flex flex-1 flex-col px-4 pb-[calc(env(safe-area-inset-bottom)+2rem)]">
      <div class="card bg-base-100 shadow-sm">
        <div class="card-body flex flex-col items-center gap-3 pt-8">
          <div class="avatar avatar-placeholder">
            <div class="w-20 rounded-full" :class="user.color">
              <span class="text-3xl font-semibold">{{ user.name.charAt(0) }}</span>
            </div>
          </div>
          <h2 class="text-xl font-bold">{{ user.name }}</h2>
          <p class="text-center text-sm text-base-content/60">{{ user.bio }}</p>
          <span
            class="badge badge-sm"
            :class="user.online ? 'badge-success' : 'badge-ghost'"
          >
            {{ user.online ? '在线' : '离线' }}
          </span>
        </div>
      </div>

      <RouterLink
        :to="`/conversations/${conversationId}`"
        class="btn btn-primary btn-block mt-6 min-h-12 cursor-pointer gap-2"
      >
        <MessageCircle class="h-5 w-5" aria-hidden="true" />
        发消息
      </RouterLink>
    </main>
  </div>

  <div
    v-else
    class="flex min-h-dvh items-center justify-center bg-base-200 px-8 text-center text-sm text-base-content/50"
  >
    未找到该用户
  </div>
</template>
