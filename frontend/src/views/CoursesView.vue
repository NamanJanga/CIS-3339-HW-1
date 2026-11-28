<script setup>
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import CourseForm from '../components/CourseForm.vue';
import CourseTable from '../components/CourseTable.vue';
import { useCourseStore } from '../stores/courses';
import { useNotificationStore } from '../stores/notifications';

const courseStore = useCourseStore();
const notifications = useNotificationStore();
const { courses, loading, error } = storeToRefs(courseStore);

onMounted(() => courseStore.fetchCourses());

async function remove(course) {
  if (!window.confirm(`Delete ${course.courseId}? Its enrollments will also be removed.`)) return;
  try {
    const result = await courseStore.deleteCourse(course.id);
    notifications.success(`Course "${course.courseId}" deleted (${result.removedEnrollments} enrollment(s) removed).`);
  } catch (err) {
    notifications.error(err.message);
  }
}
</script>

<template>
  <h1>Courses</h1>
  <CourseForm />
  <CourseTable :courses="courses" :loading="loading" :error="error" @delete="remove" />
</template>
