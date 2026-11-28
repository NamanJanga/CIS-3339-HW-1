<script setup>
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useStudentStore } from '../stores/students';
import { useCourseStore } from '../stores/courses';
import { useEnrollmentStore } from '../stores/enrollments';
import { useNotificationStore } from '../stores/notifications';

const emit = defineEmits(['enrolled']);

const studentStore = useStudentStore();
const courseStore = useCourseStore();
const enrollmentStore = useEnrollmentStore();
const notifications = useNotificationStore();
const { students, loading: studentsLoading } = storeToRefs(studentStore);
const { courses, loading: coursesLoading } = storeToRefs(courseStore);

const studentId = ref('');
const courseId = ref('');
const errors = ref({});
const submitting = ref(false);

async function submit() {
  errors.value = {};
  if (!studentId.value) errors.value.student = 'Select a student';
  if (!courseId.value) errors.value.course = 'Select a course';
  if (Object.keys(errors.value).length) return;

  submitting.value = true;
  try {
    const enrollment = await enrollmentStore.enroll(studentId.value, courseId.value);
    notifications.success(`${enrollment.student.name} enrolled in ${enrollment.course.courseId}.`);
    emit('enrolled', courseId.value);
    studentId.value = '';
    courseId.value = '';
  } catch (err) {
    notifications.error(err.message);
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <section class="card" aria-labelledby="enroll-heading">
    <h2 id="enroll-heading">Enroll a student in a course</h2>
    <p v-if="studentsLoading || coursesLoading" class="state-message" role="status">Loading students and courses…</p>
    <p v-else-if="students.length === 0 || courses.length === 0" class="state-message">
      You need at least one student and one course before enrolling.
      <RouterLink to="/students">Students</RouterLink> ·
      <RouterLink to="/courses">Courses</RouterLink>
    </p>
    <form v-else novalidate @submit.prevent="submit">
      <div class="form-grid">
        <div class="field">
          <label for="enroll-student">Student <span class="required" aria-hidden="true">*</span></label>
          <select id="enroll-student" v-model="studentId" :aria-invalid="errors.student ? 'true' : undefined" :aria-describedby="errors.student ? 'enroll-student-error' : undefined">
            <option value="">-- Select student --</option>
            <option v-for="student in students" :key="student.id" :value="student.id">
              {{ student.name }} ({{ student.studentId }})
            </option>
          </select>
          <p v-if="errors.student" id="enroll-student-error" class="field-error">{{ errors.student }}</p>
        </div>
        <div class="field">
          <label for="enroll-course">Course <span class="required" aria-hidden="true">*</span></label>
          <select id="enroll-course" v-model="courseId" :aria-invalid="errors.course ? 'true' : undefined" :aria-describedby="errors.course ? 'enroll-course-error' : undefined">
            <option value="">-- Select course --</option>
            <option v-for="course in courses" :key="course.id" :value="course.id">
              {{ course.name }} ({{ course.courseId }})
            </option>
          </select>
          <p v-if="errors.course" id="enroll-course-error" class="field-error">{{ errors.course }}</p>
        </div>
      </div>
      <button type="submit" class="btn btn-primary" :disabled="submitting">
        {{ submitting ? 'Enrolling…' : 'Enroll student' }}
      </button>
    </form>
  </section>
</template>
