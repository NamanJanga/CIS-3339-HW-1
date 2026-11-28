<script setup>
import { storeToRefs } from 'pinia';
import { useNotificationStore } from '../stores/notifications';

const notifications = useNotificationStore();
const { message } = storeToRefs(notifications);
</script>

<template>
  <div class="status-region" aria-live="polite" aria-atomic="true">
    <div
      v-if="message"
      class="banner"
      :class="message.type === 'error' ? 'banner-error' : 'banner-success'"
      :role="message.type === 'error' ? 'alert' : 'status'"
    >
      <span>{{ message.text }}</span>
      <button type="button" class="link-button" aria-label="Dismiss message" @click="notifications.dismiss()">&times;</button>
    </div>
  </div>
</template>
