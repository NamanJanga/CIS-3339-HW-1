<script setup>
import { computed, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import StudentForm from '../components/StudentForm.vue';
import StudentSearch from '../components/StudentSearch.vue';
import StudentTable from '../components/StudentTable.vue';
import { useStudentStore } from '../stores/students';
import { useNotificationStore } from '../stores/notifications';

const studentStore = useStudentStore();
const notifications = useNotificationStore();
const { students, loading, error, searchTerm } = storeToRefs(studentStore);
const searching = computed(() => searchTerm.value !== '');

onMounted(() => studentStore.fetchStudents());

async function search(term) {
  await studentStore.fetchStudents(term);
}

async function remove(student) {
  if (!window.confirm(`Delete ${student.name}? Their enrollments will also be removed.`)) return;
  try {
    const result = await studentStore.deleteStudent(student.id);
    notifications.success(`Student "${student.name}" deleted (${result.removedEnrollments} enrollment(s) removed).`);
  } catch (err) {
    notifications.error(err.message);
  }
}
</script>

<template>
  <h1>Students</h1>
  <StudentSearch @search="search" @clear="studentStore.fetchStudents()" />
  <StudentForm />
  <StudentTable :students="students" :loading="loading" :error="error" :searching="searching" @delete="remove" />
</template>
