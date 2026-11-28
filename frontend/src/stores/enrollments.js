import { ref } from 'vue';
import { defineStore } from 'pinia';
import { http } from '../api/http';

export const useEnrollmentStore = defineStore('enrollments', () => {
  const rosterCourse = ref(null);
  const roster = ref([]);
  const loading = ref(false);
  const error = ref('');

  // Throws ApiError (409 for duplicates) so the form can display it.
  async function enroll(studentId, courseId) {
    return http.post('/enrollments', { student: studentId, course: courseId });
  }

  async function fetchRoster(courseId) {
    error.value = '';
    if (!courseId) {
      rosterCourse.value = null;
      roster.value = [];
      return;
    }
    loading.value = true;
    try {
      const data = await http.get(`/courses/${courseId}/students`);
      rosterCourse.value = data.course;
      roster.value = data.students;
    } catch (err) {
      rosterCourse.value = null;
      roster.value = [];
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  return { rosterCourse, roster, loading, error, enroll, fetchRoster };
});
