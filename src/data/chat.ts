import { reactive } from 'vue'

export interface User {
  id: string
  name: string
  bio: string
  online: boolean
  color: string
}

export interface Message {
  id: string
  senderId: string
  text: string
  time: string
}

export interface Conversation {
  id: string
  userId: string
  isGroup?: boolean
  groupName?: string
  participantIds?: string[]
  messages: Message[]
  unread: number
}

export const currentUserId = 'me'

export const users = reactive<User[]>([
  { id: 'u1', name: '林晓', bio: '产品设计师，正在赶稿', online: true, color: 'bg-primary text-primary-content' },
  { id: 'u2', name: '陈默', bio: '前端工程师 · 全栈爱好者', online: true, color: 'bg-secondary text-secondary-content' },
  { id: 'u3', name: '苏晴', bio: '市场运营 · 咖啡爱好者', online: false, color: 'bg-accent text-accent-content' },
  { id: 'u4', name: '王浩', bio: '后端开发 · 周末羽毛球', online: false, color: 'bg-info text-info-content' },
  { id: 'u5', name: '周婷', bio: 'UI 设计师 · 插画练习中', online: true, color: 'bg-success text-success-content' },
  { id: 'u6', name: '赵磊', bio: '测试工程师', online: false, color: 'bg-warning text-warning-content' },
])

export const conversations = reactive<Conversation[]>([
  {
    id: 'c1',
    userId: 'u1',
    unread: 2,
    messages: [
      { id: 'm1', senderId: 'u1', text: '新的设计稿发你了，帮忙看看', time: '09:12' },
      { id: 'm2', senderId: 'me', text: '收到，下午给你反馈', time: '09:15' },
      { id: 'm3', senderId: 'u1', text: '好的，辛苦啦', time: '09:16' },
    ],
  },
  {
    id: 'c2',
    userId: 'u2',
    unread: 0,
    messages: [
      { id: 'm4', senderId: 'u2', text: '接口联调好了，可以开始测了', time: '昨天 18:40' },
      { id: 'm5', senderId: 'me', text: '我马上看', time: '昨天 18:45' },
    ],
  },
  {
    id: 'c3',
    userId: 'u3',
    unread: 0,
    messages: [
      { id: 'm6', senderId: 'me', text: '下周的排期文档你那边更新了吗', time: '周一 10:02' },
      { id: 'm7', senderId: 'u3', text: '今天下午更新完发你', time: '周一 10:05' },
    ],
  },
  {
    id: 'c4',
    userId: 'u5',
    unread: 1,
    messages: [
      { id: 'm8', senderId: 'u5', text: '上线预告文案记得确认一下～', time: '10:31' },
    ],
  },
  {
    id: 'c5',
    userId: '',
    isGroup: true,
    groupName: '产品讨论组',
    participantIds: ['u1', 'u2', 'u5'],
    unread: 0,
    messages: [
      { id: 'g1', senderId: 'u1', text: '新版首页的原型图我放共享文件夹了', time: '14:02' },
      { id: 'g2', senderId: 'u5', text: '收到，下午我抽时间过一遍', time: '14:05' },
      { id: 'g3', senderId: 'u2', text: '我这边接口已经准备好了，随时可以联调', time: '14:08' },
      { id: 'g4', senderId: 'me', text: '好，那我先看原型', time: '14:10' },
    ],
  },
])

export function findUser(userId: string): User | undefined {
  return users.find((user) => user.id === userId)
}

export function findConversation(id: string): Conversation | undefined {
  return conversations.find((conversation) => conversation.id === id)
}

export function conversationForUser(userId: string): Conversation {
  const existing = conversations.find((conversation) => conversation.userId === userId)
  if (existing) return existing

  const conversation: Conversation = { id: `c-${userId}`, userId, messages: [], unread: 0 }
  conversations.push(conversation)
  return conversation
}

export function sendMessage(conversationId: string, text: string) {
  const conversation = conversations.find((item) => item.id === conversationId)
  if (!conversation || !text.trim()) return

  const now = new Date()
  const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  conversation.messages.push({
    id: `m-${Date.now()}`,
    senderId: currentUserId,
    text: text.trim(),
    time,
  })
}
