<script setup lang="ts">
import { Plus, Search, UserPlus } from '@lucide/vue'
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { conversations, findUser, type Conversation } from '../data/chat'

interface ChatListItem {
  conversationId: string
  name: string
  avatarText: string
  avatarColor: string
  lastMessage: string
  lastTime: string
  unread: number
}

const keyword = ref('')

const items = computed<ChatListItem[]>(() =>
  conversations
    .map((conversation) => {
      const user = conversation.isGroup ? undefined : findUser(conversation.userId)
      const last = conversation.messages[conversation.messages.length - 1]
      return {
        conversationId: conversation.id,
        name: conversation.isGroup
          ? (conversation.groupName ?? '群聊')
          : (user?.name ?? '未知用户'),
        avatarText: conversation.isGroup
          ? (conversation.groupName?.charAt(0) ?? '群')
          : (user?.name.charAt(0) ?? '?'),
        avatarColor: conversation.isGroup
          ? 'bg-neutral text-neutral-content'
          : (user?.color ?? 'bg-primary text-primary-content'),
        lastMessage: formatLastMessage(conversation),
        lastTime: last?.time ?? '',
        unread: conversation.unread,
      }
    })
    .filter((item) => {
      const keywordValue = keyword.value.trim().toLowerCase()
      if (!keywordValue) return true
      return (
        item.name.toLowerCase().includes(keywordValue) ||
        item.lastMessage.toLowerCase().includes(keywordValue)
      )
    }),
)

function formatLastMessage(conversation: Conversation): string {
  const last = conversation.messages[conversation.messages.length - 1]
  if (!last) return '暂无消息'
  if (conversation.isGroup) {
    const sender = last.senderId === 'me' ? '我' : (findUser(last.senderId)?.name ?? '未知')
    return `${sender}：${last.text}`
  }
  return `${last.senderId === 'me' ? '我：' : ''}${last.text}`
}
</script>

<template>
  <div class="flex min-h-full flex-col">
    <header
      class="sticky top-0 z-20 bg-base-100/95 px-4 pb-3 pt-[calc(env(safe-area-inset-top)+0.75rem)] backdrop-blur"
    >
      <div class="relative flex items-center justify-center py-0.5">
        <p class="text-lg font-bold">Chat</p>
        <div class="dropdown dropdown-end absolute right-0">
          <button
            type="button"
            tabindex="0"
            role="button"
            class="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-base-content/70 transition-colors hover:text-base-content active:bg-base-200"
            aria-label="添加"
          >
            <Plus class="h-5 w-5" aria-hidden="true" />
          </button>
          <ul
            tabindex="0"
            class="dropdown-content menu z-30 mt-1 w-44 rounded-xl border border-base-200 bg-base-100 p-1 shadow-lg"
          >
            <li>
              <RouterLink to="/add-friend" class="gap-2">
                <UserPlus class="h-4 w-4" aria-hidden="true" />
                添加好友
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="relative mt-1.5">
        <Search
          class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-base-content/40"
          aria-hidden="true"
        />
        <input
          v-model="keyword"
          type="search"
          class="input h-10 w-full rounded-full pl-9 text-sm"
          placeholder="搜索会话"
          enterkeyhint="search"
        />
      </div>
    </header>

    <p
      v-if="items.length === 0"
      class="px-8 py-16 text-center text-sm text-base-content/50"
    >
      {{ keyword.trim() ? '没有找到相关会话' : '还没有对话，去联系人里找个朋友聊聊吧' }}
    </p>

    <ul v-else class="flex-1 bg-base-100">
      <li v-for="item in items" :key="item.conversationId">
        <RouterLink
          :to="`/conversations/${item.conversationId}`"
          class="flex cursor-pointer items-center gap-3 px-4 pt-3 transition-colors duration-200 active:bg-base-200"
        >
          <div class="avatar avatar-placeholder">
            <div class="w-12 rounded-full" :class="item.avatarColor">
              <span class="text-lg font-semibold">{{ item.avatarText }}</span>
            </div>
          </div>

          <div class="min-w-0 flex-1">
            <div class="flex min-h-13 flex-col justify-center gap-0.5 pb-3">
              <div class="flex items-baseline justify-between gap-2">
                <p class="truncate font-medium">{{ item.name }}</p>
                <span class="shrink-0 text-xs text-base-content/50">{{ item.lastTime }}</span>
              </div>
              <div class="flex items-center justify-between gap-2">
                <p class="truncate text-sm text-base-content/60">{{ item.lastMessage }}</p>
                <span v-if="item.unread" class="badge badge-primary badge-sm shrink-0">
                  {{ item.unread }}
                </span>
              </div>
            </div>
            <div class="border-b border-base-200" />
          </div>
        </RouterLink>
      </li>
    </ul>
  </div>
</template>
