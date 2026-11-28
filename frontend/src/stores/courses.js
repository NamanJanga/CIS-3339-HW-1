import { ref } from 'vue';
import { defineStore } from 'pinia';
import { http } from '../api/http';

export const useCourseStore = defineStore('courses', () => {
  const courses = ref([]);
  const loading = ref(false);
  const error = ref('');

  async function fetchCourses() {
    loading.value = true;
    error.value = '';
    try {
      courses.value = await http.get('/courses');
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  async function addCourse(payload) {
    const created = await http.post('/courses', payload);
    await fetchCourses();
    return created;
  }

  async function deleteCourse(id) {
    const result = await http.delete(`/courses/${id}`);
    await fetchCourses();
    return result;
  }

  return { courses, loading, error, fetchCourses, addCourse, deleteCourse };
});
