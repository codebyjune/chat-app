<script setup lang="ts">
import { computed, ref } from 'vue'
import AppButton from '../ui/AppButton.vue'
import AppInput from '../ui/AppInput.vue'
import PasswordInput from '../ui/PasswordInput.vue'

export interface RegisterPayload {
  name: string
  email: string
  password: string
  agreed: boolean
}

type Field = 'name' | 'email' | 'password' | 'confirmPassword'

const emit = defineEmits<{ submit: [payload: RegisterPayload] }>()

defineProps<{
  loading?: boolean
}>()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const agreed = ref(false)
const termsError = ref(false)
const touched = ref<Record<Field, boolean>>({
  name: false,
  email: false,
  password: false,
  confirmPassword: false,
})

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const FIELD_IDS: Record<Field, string> = {
  name: 'register-name',
  email: 'register-email',
  password: 'register-password',
  confirmPassword: 'register-confirm',
}

const errors = computed<Record<Field, string>>(() => ({
  name: name.value.trim() ? '' : '请输入昵称',
  email: !email.value.trim()
    ? '请输入邮箱'
    : EMAIL_RE.test(email.value)
      ? ''
      : '邮箱格式不正确',
  password: !password.value
    ? '请输入密码'
    : password.value.length < 8
      ? '密码至少需要 8 位'
      : '',
  confirmPassword: !confirmPassword.value
    ? '请再次输入密码'
    : confirmPassword.value !== password.value
      ? '两次输入的密码不一致'
      : '',
}))

function onBlur(field: Field) {
  touched.value[field] = true
}

function onSubmit() {
  touched.value = { name: true, email: true, password: true, confirmPassword: true }
  termsError.value = !agreed.value

  const firstInvalid = (Object.keys(errors.value) as Field[]).find((key) => errors.value[key])
  if (firstInvalid) {
    document.getElementById(FIELD_IDS[firstInvalid])?.focus()
    return
  }
  if (!agreed.value) return

  emit('submit', {
    name: name.value.trim(),
    email: email.value.trim(),
    password: password.value,
    agreed: agreed.value,
  })
}
</script>

<template>
  <form class="flex flex-col gap-4" novalidate @submit.prevent="onSubmit">
    <div class="flex flex-col gap-1">
      <h2 class="text-2xl font-bold">创建账号</h2>
      <p class="text-sm text-base-content/60">注册后即可开始和团队沟通</p>
    </div>

    <AppInput
      id="register-name"
      v-model="name"
      label="昵称"
      name="nickname"
      placeholder="怎么称呼你"
      autocomplete="nickname"
      enterkeyhint="next"
      autocapitalize="words"
      :error="touched.name ? errors.name : ''"
      required
      @blur="onBlur('name')"
    />

    <AppInput
      id="register-email"
      v-model="email"
      label="邮箱"
      name="email"
      type="email"
      placeholder="you@example.com"
      autocomplete="email"
      inputmode="email"
      enterkeyhint="next"
      autocapitalize="none"
      autocorrect="off"
      :error="touched.email ? errors.email : ''"
      required
      @blur="onBlur('email')"
    />

    <PasswordInput
      id="register-password"
      v-model="password"
      label="密码"
      name="new-password"
      placeholder="至少 8 位"
      autocomplete="new-password"
      enterkeyhint="next"
      :error="touched.password ? errors.password : ''"
      required
      @blur="onBlur('password')"
    />

    <PasswordInput
      id="register-confirm"
      v-model="confirmPassword"
      label="确认密码"
      name="confirm-password"
      placeholder="再次输入密码"
      autocomplete="new-password"
      enterkeyhint="go"
      :error="touched.confirmPassword ? errors.confirmPassword : ''"
      required
      @blur="onBlur('confirmPassword')"
    />

    <div class="flex flex-col gap-1">
      <label class="flex min-h-11 cursor-pointer items-center gap-2 py-2 text-sm">
        <input
          v-model="agreed"
          type="checkbox"
          class="checkbox checkbox-sm"
          @change="termsError = false"
        />
        <span class="text-base-content/70">
          我已阅读并同意
          <a href="#" class="link link-primary cursor-pointer" @click.prevent>《服务条款》</a>
          和
          <a href="#" class="link link-primary cursor-pointer" @click.prevent>《隐私政策》</a>
        </span>
      </label>
      <p v-if="termsError" class="text-sm text-error">请先同意服务条款和隐私政策</p>
    </div>

    <AppButton type="submit" block :loading="loading">注册</AppButton>
  </form>
</template>
