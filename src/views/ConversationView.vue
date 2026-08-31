<script setup lang="ts">
import { ChevronLeft, Send } from '@lucide/vue'
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { findConversation, findUser, sendMessage } from '../data/chat'

const route = useRoute()
const router = useRouter()

const conversation = computed(() => findConversation(String(route.params.id)))
const isGroup = computed(() => conversation.value?.isGroup ?? false)

const title = computed(() => {
  const conv = conversation.value
  if (!conv) return ''
  if (conv.isGroup) return conv.groupName ?? '群聊'
  return findUser(conv.userId)?.name ?? '未知用户'
})

const subtitle = computed(() => {
  const conv = conversation.value
  if (!conv) return ''
  if (conv.isGroup) return `群聊 · ${(conv.participantIds?.length ?? 0) + 1} 人`
  const user = findUser(conv.userId)
  return user ? (user.online ? '在线' : '离线') : ''
})

const avatarText = computed(() => title.value.charAt(0) || '群')

const avatarColor = computed(() => {
  const conv = conversation.value
  if (!conv) return 'bg-primary text-primary-content'
  if (conv.isGroup) return 'bg-neutral text-neutral-content'
  return findUser(conv.userId)?.color ?? 'bg-primary text-primary-content'
})

const draft = ref('')
const messageListRef = ref<HTMLElement | null>(null)

watch(
  conversation,
  (conversation) => {
    if (conversation) conversation.unread = 0
  },
  { immediate: true },
)

onMounted(() => {
  scrollToBottom()
})

function isMine(senderId: string) {
  return senderId === 'me'
}

function senderName(senderId: string) {
  return findUser(senderId)?.name ?? '未知用户'
}

function onSend() {
  if (!conversation.value || !draft.value.trim()) return
  sendMessage(conversation.value.id, draft.value)
  draft.value = ''
  scrollToBottom()
}

function scrollToBottom() {
  nextTick(() => {
    const el = messageListRef.value
    if (el) el.scrollTop = el.scrollHeight
  })
}
</script>

<template>
  <div v-if="conversation" class="flex h-dvh flex-col bg-base-200 pt-[env(safe-area-inset-top)]">
    <header class="flex h-14 shrink-0 items-center gap-2 border-b border-base-200 bg-base-100 px-2">
      <button
        type="button"
        class="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors active:bg-base-200"
        aria-label="返回"
        @click="router.back()"
      >
        <ChevronLeft class="h-6 w-6" aria-hidden="true" />
      </button>

      <div class="avatar avatar-placeholder">
        <div class="w-9 rounded-full" :class="avatarColor">
          <span class="text-sm font-semibold">{{ avatarText }}</span>
        </div>
      </div>

      <div class="min-w-0">
        <p class="truncate font-medium">{{ title }}</p>
        <p class="text-xs" :class="subtitle === '在线' ? 'text-success' : 'text-base-content/50'">
          {{ subtitle }}
        </p>
      </div>
    </header>

    <main
      ref="messageListRef"
      class="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4"
    >
      <p
        v-if="conversation.messages.length === 0"
        class="pt-10 text-center text-sm text-base-content/50"
      >
        打个招呼开始聊天吧
      </p>

      <div
        v-for="message in conversation.messages"
        :key="message.id"
        class="chat"
        :class="isMine(message.senderId) ? 'chat-end' : 'chat-start'"
      >
        <div
          v-if="isGroup && !isMine(message.senderId)"
          class="chat-header text-xs text-base-content/50"
        >
          {{ senderName(message.senderId) }}
        </div>
        <div
          class="chat-bubble text-sm"
          :class="isMine(message.senderId) ? 'chat-bubble-primary' : 'bg-base-100'"
        >
          {{ message.text }}
        </div>
      </div>
    </main>

    <form
      class="flex shrink-0 items-center gap-2 bg-base-100 p-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]"
      @submit.prevent="onSend"
    >
      <input
        v-model="draft"
        type="text"
        class="input h-10 min-w-0 flex-1 rounded-full px-4 text-base"
        placeholder="输入消息…"
        enterkeyhint="send"
        autocomplete="off"
      />
      <button
        type="submit"
        class="btn btn-primary h-10 min-h-10 cursor-pointer gap-2 rounded-full px-4"
        :disabled="!draft.trim()"
      >
        <Send class="h-4 w-4" aria-hidden="true" />
        发送
      </button>
    </form>
  </div>
</template>
