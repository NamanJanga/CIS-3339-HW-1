import { ref } from 'vue';
import { defineStore } from 'pinia';

// Shared success/error banner used by every view.
export const useNotificationStore = defineStore('notifications', () => {
  const message = ref(null); // { type: 'success' | 'error', text }
  let timer = null;

  function dismiss() {
    clearTimeout(timer);
    message.value = null;
  }

  function show(type, text) {
    clearTimeout(timer);
    message.value = { type, text };
    if (type === 'success') {
      timer = setTimeout(dismiss, 5000);
    }
  }

  return {
    message,
    dismiss,
    success: (text) => show('success', text),
    error: (text) => show('error', text),
  };
});
