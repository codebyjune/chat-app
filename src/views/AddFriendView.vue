<script setup lang="ts">
import { ChevronLeft, UserPlus } from '@lucide/vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const account = ref('')
const sent = ref(false)

function onSubmit() {
  if (!account.value.trim()) return
  // TODO: 调用后端发送好友申请
  sent.value = true
}
</script>

<template>
  <div class="flex min-h-dvh flex-col bg-base-200 pt-[env(safe-area-inset-top)]">
    <header class="flex h-14 shrink-0 items-center gap-1 px-2">
      <button
        type="button"
        class="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors active:bg-base-200"
        aria-label="返回"
        @click="router.back()"
      >
        <ChevronLeft class="h-6 w-6" aria-hidden="true" />
      </button>
      <h1 class="text-base font-semibold">添加好友</h1>
    </header>

    <main class="flex flex-1 flex-col px-4">
      <form v-if="!sent" class="flex flex-col gap-4" @submit.prevent="onSubmit">
        <p class="mt-2 text-sm text-base-content/60">输入对方的账号，找到后即可发送好友申请</p>

        <label class="flex flex-col gap-1.5">
          <span class="text-sm font-medium">账号</span>
          <div class="relative">
            <UserPlus
              class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-base-content/40"
              aria-hidden="true"
            />
            <input
              v-model="account"
              type="text"
              class="input h-12 w-full rounded-xl pl-10 text-base"
              placeholder="输入账号"
              autocomplete="off"
              enterkeyhint="search"
            />
          </div>
        </label>

        <button
          type="submit"
          class="btn btn-primary min-h-12 cursor-pointer"
          :disabled="!account.trim()"
        >
          添加
        </button>
      </form>

      <div v-else class="flex flex-1 flex-col items-center justify-center gap-3 text-center">
        <UserPlus class="h-12 w-12 text-base-content/30" aria-hidden="true" />
        <p class="font-medium">好友申请已发送</p>
        <p class="text-sm text-base-content/50">等待对方通过后即可开始聊天</p>
      </div>
    </main>
  </div>
</template>
