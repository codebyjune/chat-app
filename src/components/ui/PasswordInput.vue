<script setup lang="ts">
import { Eye, EyeOff } from '@lucide/vue'
import { ref } from 'vue'
import AppInput from './AppInput.vue'

withDefaults(
  defineProps<{
    id: string
    label: string
    name?: string
    placeholder?: string
    autocomplete?: string
    enterkeyhint?: 'enter' | 'done' | 'go' | 'next' | 'previous' | 'search' | 'send'
    required?: boolean
    error?: string
  }>(),
  {
    name: '',
    placeholder: '',
    autocomplete: 'off',
    required: false,
    error: '',
  },
)

const model = defineModel<string>({ default: '' })
const emit = defineEmits<{ blur: [] }>()
const show = ref(false)
</script>

<template>
  <AppInput
    :id="id"
    v-model="model"
    :label="label"
    :name="name"
    :type="show ? 'text' : 'password'"
    :placeholder="placeholder"
    :autocomplete="autocomplete"
    :enterkeyhint="enterkeyhint"
    autocapitalize="none"
    autocorrect="off"
    :required="required"
    :error="error"
    @blur="emit('blur')"
  >
    <template #suffix>
      <button
        type="button"
        class="absolute inset-y-0 right-0 flex h-full w-11 cursor-pointer items-center justify-center text-base-content/50 transition hover:text-base-content"
        :aria-label="show ? '隐藏密码' : '显示密码'"
        @click="show = !show"
      >
        <Eye v-if="show" class="h-5 w-5" aria-hidden="true" />
        <EyeOff v-else class="h-5 w-5" aria-hidden="true" />
      </button>
    </template>
  </AppInput>
</template>
