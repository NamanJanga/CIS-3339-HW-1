<script setup>
import AppNav from './components/AppNav.vue';
import StatusMessage from './components/StatusMessage.vue';
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <AppNav />
  <main id="main" class="container">
    <StatusMessage />
    <RouterView />
  </main>
</template>
