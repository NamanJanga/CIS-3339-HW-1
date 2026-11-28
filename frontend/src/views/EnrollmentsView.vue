<script setup>
import { onMounted, ref } from 'vue';
import EnrollmentForm from '../components/EnrollmentForm.vue';
import CourseRoster from '../components/CourseRoster.vue';
import { useStudentStore } from '../stores/students';
import { useCourseStore } from '../stores/courses';

const studentStore = useStudentStore();
const courseStore = useCourseStore();
const rosterRef = ref(null);

// Dropdowns are populated from the backend every time the view opens.
onMounted(() => {
  studentStore.fetchStudents();
  courseStore.fetchCourses();
});
</script>

<template>
  <h1>Enrollments</h1>
  <EnrollmentForm @enrolled="(courseId) => rosterRef?.refresh(courseId)" />
  <CourseRoster ref="rosterRef" />
</template>
