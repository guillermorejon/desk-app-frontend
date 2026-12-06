<script setup lang="ts">
import { useAuthStore } from './stores/auth';
const authStore = useAuthStore();
</script>

<template>
  <div v-if="authStore.loading">Cargando sesión...</div>
  <router-view v-else />
</template>

<style>
html,
body {
  margin: 0;
  padding: 0;
  height: 100%;
  overflow: hidden;
  font-family: 'Inter', sans-serif;

}

#app {
  height: 100%;
}
</style>
