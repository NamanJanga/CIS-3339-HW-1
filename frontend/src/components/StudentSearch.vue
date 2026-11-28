<script setup>
import { ref } from 'vue';
import BaseField from './BaseField.vue';

const emit = defineEmits(['search', 'clear']);
const term = ref('');

function submit() {
  if (!term.value.trim()) {
    emit('clear');
    return;
  }
  emit('search', term.value.trim());
}

function clear() {
  term.value = '';
  emit('clear');
}
</script>

<template>
  <section class="card" aria-labelledby="search-student-heading">
    <h2 id="search-student-heading">Search for a student</h2>
    <form class="inline-form" role="search" @submit.prevent="submit">
      <BaseField v-model="term" label="Student name or ID" type="search" />
      <div class="button-row">
        <button type="submit" class="btn btn-primary">Search</button>
        <button type="button" class="btn" @click="clear">Show all</button>
      </div>
    </form>
  </section>
</template>
