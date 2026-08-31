import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
      meta: { title: '登录' },
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/RegisterView.vue'),
      meta: { title: '注册' },
    },
    {
      path: '/',
      component: MainLayout,
      children: [
        {
          path: 'chat',
          name: 'chat',
          component: () => import('../views/ChatListView.vue'),
          meta: { title: '对话' },
        },
        {
          path: 'contacts',
          name: 'contacts',
          component: () => import('../views/ContactsView.vue'),
          meta: { title: '联系人' },
        },
        {
          path: 'me',
          name: 'me',
          component: () => import('../views/MeView.vue'),
          meta: { title: '我的' },
        },
      ],
    },
    {
      path: '/users/:id',
      name: 'user-profile',
      component: () => import('../views/UserProfileView.vue'),
      meta: { title: '个人资料' },
    },
    {
      path: '/add-friend',
      name: 'add-friend',
      component: () => import('../views/AddFriendView.vue'),
      meta: { title: '添加好友' },
    },
    {
      path: '/conversations/:id',
      name: 'conversation',
      component: () => import('../views/ConversationView.vue'),
      meta: { title: '对话' },
    },
  ],
})

router.afterEach((to) => {
  const title = to.meta.title as string | undefined
  document.title = title ? `${title} - Chat` : 'Chat'
})

export default router
