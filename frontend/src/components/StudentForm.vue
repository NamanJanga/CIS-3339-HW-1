<script setup>
import { reactive, ref } from 'vue';
import BaseField from './BaseField.vue';
import { useStudentStore } from '../stores/students';
import { useNotificationStore } from '../stores/notifications';

const students = useStudentStore();
const notifications = useNotificationStore();

const emptyForm = () => ({ name: '', studentId: '', phone: '', zip: '' });
const form = reactive(emptyForm());
const errors = reactive({});
const submitting = ref(false);

function validate() {
  const found = {};
  if (!form.name.trim()) found.name = 'Name is required';
  if (!form.studentId.trim()) found.studentId = 'Student ID is required';
  else if (!/^\d{1,12}$/.test(form.studentId.trim())) found.studentId = 'Student ID must contain digits only';
  if (!form.phone.trim()) found.phone = 'Phone number is required';
  else if (!/^[0-9()+\-.\s]{7,20}$/.test(form.phone.trim())) found.phone = 'Enter a valid phone number, e.g. 555-1234';
  if (!form.zip.trim()) found.zip = 'ZIP code is required';
  else if (!/^\d{5}(-\d{4})?$/.test(form.zip.trim())) found.zip = 'ZIP code must be 5 digits';
  return found;
}

async function submit() {
  Object.keys(errors).forEach((key) => delete errors[key]);
  Object.assign(errors, validate());
  if (Object.keys(errors).length) return;

  submitting.value = true;
  try {
    const created = await students.addStudent({ ...form });
    notifications.success(`Student "${created.name}" added.`);
    Object.assign(form, emptyForm());
  } catch (err) {
    // Server-side field errors (e.g. duplicate student ID) appear next to the field.
    if (err.details) Object.assign(errors, err.details);
    notifications.error(err.message);
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <section class="card" aria-labelledby="add-student-heading">
    <h2 id="add-student-heading">Add a student</h2>
    <form novalidate @submit.prevent="submit">
      <div class="form-grid">
        <BaseField v-model="form.name" label="Name" autocomplete="name" required :error="errors.name" />
        <BaseField v-model="form.studentId" label="Student ID" inputmode="numeric" required :error="errors.studentId" />
        <BaseField v-model="form.phone" label="Phone" type="tel" autocomplete="tel" required :error="errors.phone" hint="Example: 555-1234" />
        <BaseField v-model="form.zip" label="ZIP code" inputmode="numeric" autocomplete="postal-code" required :error="errors.zip" />
      </div>
      <button type="submit" class="btn btn-primary" :disabled="submitting">
        {{ submitting ? 'Adding…' : 'Add student' }}
      </button>
    </form>
  </section>
</template>
