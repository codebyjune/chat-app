<script setup lang="ts">
withDefaults(
  defineProps<{
    type?: 'button' | 'submit'
    variant?: 'primary' | 'outline' | 'ghost'
    loading?: boolean
    block?: boolean
  }>(),
  {
    type: 'button',
    variant: 'primary',
    loading: false,
    block: false,
  },
)
</script>

<template>
  <button
    :type="type"
    class="btn min-h-12 cursor-pointer"
    :class="[`btn-${variant}`, { 'btn-block': block }]"
    :disabled="loading"
  >
    <span v-if="loading" class="loading loading-spinner" />
    <slot />
  </button>
</template>
