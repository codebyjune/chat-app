<script setup lang="ts">
withDefaults(
  defineProps<{
    id: string
    label: string
    name?: string
    type?: string
    placeholder?: string
    autocomplete?: string
    autocorrect?: string
    inputmode?: 'text' | 'none' | 'search' | 'email' | 'tel' | 'url' | 'numeric' | 'decimal'
    enterkeyhint?: 'enter' | 'done' | 'go' | 'next' | 'previous' | 'search' | 'send'
    autocapitalize?: string
    required?: boolean
    error?: string
  }>(),
  {
    name: '',
    type: 'text',
    placeholder: '',
    autocomplete: 'off',
    autocorrect: '',
    autocapitalize: '',
    required: false,
    error: '',
  },
)

const model = defineModel<string>({ default: '' })
const emit = defineEmits<{ blur: [] }>()
</script>

<template>
  <fieldset class="fieldset">
    <legend class="fieldset-legend">
      {{ label }}<span v-if="required" class="text-error"> *</span>
    </legend>
    <div class="relative">
      <input
        :id="id"
        v-model="model"
        :name="name"
        :type="type"
        class="input h-12 w-full text-base"
        :class="{ 'pr-12': $slots.suffix, 'input-error': error }"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :autocorrect="autocorrect || undefined"
        :inputmode="inputmode"
        :enterkeyhint="enterkeyhint"
        :autocapitalize="autocapitalize || undefined"
        :required="required"
        @blur="emit('blur')"
      />
      <slot name="suffix" />
    </div>
    <p v-if="error" class="fieldset-label text-error">{{ error }}</p>
  </fieldset>
</template>
