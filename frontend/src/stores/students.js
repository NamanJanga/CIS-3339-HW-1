import { ref } from 'vue';
import { defineStore } from 'pinia';
import { http } from '../api/http';

export const useStudentStore = defineStore('students', () => {
  const students = ref([]);
  const loading = ref(false);
  const error = ref('');
  const searchTerm = ref('');

  // Loads all students, or only matches when a search term is given.
  async function fetchStudents(term = '') {
    loading.value = true;
    error.value = '';
    searchTerm.value = term.trim();
    try {
      const query = searchTerm.value ? `?name=${encodeURIComponent(searchTerm.value)}` : '';
      students.value = await http.get(`/students${query}`);
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  // Throws ApiError so the form can show field-level messages.
  async function addStudent(payload) {
    const created = await http.post('/students', payload);
    await fetchStudents(searchTerm.value);
    return created;
  }

  async function deleteStudent(id) {
    const result = await http.delete(`/students/${id}`);
    await fetchStudents(searchTerm.value);
    return result;
  }

  return { students, loading, error, searchTerm, fetchStudents, addStudent, deleteStudent };
});
