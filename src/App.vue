<script setup lang="ts">
// Router is used by router-view below
import { useRouter } from 'vue-router'
useRouter()
</script>

<template>
  <div class="app">
    <router-view />
  </div>
</template>

<style>
body {
  margin: 0;
  padding: 0;
}

.app {
  min-height: 100vh;
}
</style>


