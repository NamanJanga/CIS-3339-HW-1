<script setup>
import { reactive, ref } from 'vue';
import BaseField from './BaseField.vue';
import { useCourseStore } from '../stores/courses';
import { useNotificationStore } from '../stores/notifications';

const courses = useCourseStore();
const notifications = useNotificationStore();

const form = reactive({ courseId: '', name: '' });
const errors = reactive({});
const submitting = ref(false);

function validate() {
  const found = {};
  if (!form.courseId.trim()) found.courseId = 'Course ID is required';
  else if (!/^[A-Za-z0-9][A-Za-z0-9 _-]{0,19}$/.test(form.courseId.trim())) {
    found.courseId = 'Use letters, numbers, spaces, - or _ (max 20 characters)';
  }
  if (!form.name.trim()) found.name = 'Course name is required';
  return found;
}

async function submit() {
  Object.keys(errors).forEach((key) => delete errors[key]);
  Object.assign(errors, validate());
  if (Object.keys(errors).length) return;

  submitting.value = true;
  try {
    const created = await courses.addCourse({ ...form });
    notifications.success(`Course "${created.courseId}" added.`);
    form.courseId = '';
    form.name = '';
  } catch (err) {
    if (err.details) Object.assign(errors, err.details);
    notifications.error(err.message);
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <section class="card" aria-labelledby="add-course-heading">
    <h2 id="add-course-heading">Add a course</h2>
    <form novalidate @submit.prevent="submit">
      <div class="form-grid">
        <BaseField v-model="form.courseId" label="Course ID" required :error="errors.courseId" hint="Example: CIS 3339" />
        <BaseField v-model="form.name" label="Course name" required :error="errors.name" />
      </div>
      <button type="submit" class="btn btn-primary" :disabled="submitting">
        {{ submitting ? 'Adding…' : 'Add course' }}
      </button>
    </form>
  </section>
</template>
