<script setup>
defineProps({
  courses: { type: Array, required: true },
  loading: { type: Boolean, default: false },
  error: { type: String, default: '' },
});
const emit = defineEmits(['delete']);
</script>

<template>
  <section class="card" aria-labelledby="course-list-heading">
    <h2 id="course-list-heading">All courses</h2>

    <p v-if="loading" class="state-message" role="status">Loading courses…</p>
    <p v-else-if="error" class="state-message state-error" role="alert">{{ error }}</p>
    <p v-else-if="courses.length === 0" class="state-message">No courses yet. Add one above.</p>

    <div v-else class="table-wrap">
      <table>
        <caption class="sr-only">Courses</caption>
        <thead>
          <tr>
            <th scope="col">Course ID</th>
            <th scope="col">Name</th>
            <th scope="col"><span class="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="course in courses" :key="course.id">
            <td>{{ course.courseId }}</td>
            <td>{{ course.name }}</td>
            <td>
              <button type="button" class="btn btn-danger" :aria-label="`Delete ${course.courseId}`" @click="emit('delete', course)">
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
