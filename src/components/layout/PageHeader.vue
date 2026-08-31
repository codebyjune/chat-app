<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <header
    class="sticky top-0 z-10 border-b border-base-200 bg-base-100/95 px-4 pb-3 pt-[calc(env(safe-area-inset-top)+1rem)] backdrop-blur"
  >
    <h1 class="text-xl font-bold">{{ title }}</h1>
  </header>
</template>
