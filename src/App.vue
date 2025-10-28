<template>
  <div class="app-container">
    <header class="app-header">
      <p>Тестовая таблица</p>
    </header>

    <main class="app-main">
      <n-config-provider>
        <RouterView />
      </n-config-provider>
    </main>
  </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<style scoped></style>