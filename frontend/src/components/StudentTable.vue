<script setup>
defineProps({
  students: { type: Array, required: true },
  loading: { type: Boolean, default: false },
  error: { type: String, default: '' },
  searching: { type: Boolean, default: false },
});
const emit = defineEmits(['delete']);
</script>

<template>
  <section class="card" aria-labelledby="student-results-heading">
    <h2 id="student-results-heading">{{ searching ? 'Search results' : 'All students' }}</h2>

    <p v-if="loading" class="state-message" role="status">Loading students…</p>
    <p v-else-if="error" class="state-message state-error" role="alert">{{ error }}</p>
    <p v-else-if="students.length === 0" class="state-message">
      {{ searching ? 'No students match your search.' : 'No students yet. Add one above.' }}
    </p>

    <div v-else class="table-wrap">
      <table>
        <caption class="sr-only">Students</caption>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">ID</th>
            <th scope="col">Phone</th>
            <th scope="col">ZIP</th>
            <th scope="col"><span class="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="student in students" :key="student.id">
            <td>{{ student.name }}</td>
            <td>{{ student.studentId }}</td>
            <td>{{ student.phone }}</td>
            <td>{{ student.zip }}</td>
            <td>
              <button type="button" class="btn btn-danger" :aria-label="`Delete ${student.name}`" @click="emit('delete', student)">
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
