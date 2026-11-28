<script setup>
import { ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useCourseStore } from '../stores/courses';
import { useEnrollmentStore } from '../stores/enrollments';

const courseStore = useCourseStore();
const enrollmentStore = useEnrollmentStore();
const { courses } = storeToRefs(courseStore);
const { rosterCourse, roster, loading, error } = storeToRefs(enrollmentStore);

const selectedCourse = ref('');
const listed = ref(false);

async function listStudents() {
  listed.value = false;
  if (!selectedCourse.value) {
    await enrollmentStore.fetchRoster('');
    return;
  }
  await enrollmentStore.fetchRoster(selectedCourse.value);
  listed.value = true;
}

// If the selected course was deleted elsewhere, reset the selection.
watch(courses, (list) => {
  if (selectedCourse.value && !list.some((course) => course.id === selectedCourse.value)) {
    selectedCourse.value = '';
    listed.value = false;
    enrollmentStore.fetchRoster('');
  }
});

// Called by the parent after a new enrollment so the visible roster stays current.
function refresh(courseId) {
  if (listed.value && courseId === selectedCourse.value) listStudents();
}

defineExpose({ refresh });
</script>

<template>
  <section class="card" aria-labelledby="roster-heading">
    <h2 id="roster-heading">Students in a course</h2>
    <form class="inline-form" @submit.prevent="listStudents">
      <div class="field">
        <label for="roster-course">Course</label>
        <select id="roster-course" v-model="selectedCourse">
          <option value="">-- Select course --</option>
          <option v-for="course in courses" :key="course.id" :value="course.id">
            {{ course.name }} ({{ course.courseId }})
          </option>
        </select>
      </div>
      <div class="button-row">
        <button type="submit" class="btn btn-primary" :disabled="!selectedCourse">List students</button>
      </div>
    </form>

    <div aria-live="polite">
      <p v-if="loading" class="state-message" role="status">Loading roster…</p>
      <p v-else-if="error" class="state-message state-error" role="alert">{{ error }}</p>
      <template v-else-if="listed && rosterCourse">
        <p v-if="roster.length === 0" class="state-message">No students are enrolled in {{ rosterCourse.courseId }} yet.</p>
        <div v-else class="table-wrap">
          <table>
            <caption>Enrolled in {{ rosterCourse.name }} ({{ rosterCourse.courseId }}): {{ roster.length }}</caption>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">ID</th>
                <th scope="col">Phone</th>
                <th scope="col">ZIP</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="student in roster" :key="student.id">
                <td>{{ student.name }}</td>
                <td>{{ student.studentId }}</td>
                <td>{{ student.phone }}</td>
                <td>{{ student.zip }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>
    </div>
  </section>
</template>
