<script setup lang="ts">
import TabBar from '../components/layout/TabBar.vue'
</script>

<template>
  <div class="flex h-dvh flex-col bg-base-200">
    <main class="min-h-0 flex-1 overflow-y-auto">
      <router-view />
    </main>
    <TabBar />
  </div>
</template>
