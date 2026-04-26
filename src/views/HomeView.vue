<template>
  <div>
    <h1>Start a Life Story</h1>
    <p class="muted" style="margin-bottom: 2rem;">
      Memoria will guide you through a biographical interview, building a full life narrative one question at a time.
    </p>

    <div class="card">
      <form @submit.prevent="createSubject">
        <label for="name">Full name</label>
        <input id="name" v-model="form.name" type="text" placeholder="e.g. Jane Doe" required />

        <label for="dob">Date of birth</label>
        <input id="dob" v-model="form.dob" type="date" />

        <label for="birthplace">Birthplace</label>
        <input id="birthplace" v-model="form.birthplace" type="text" placeholder="e.g. Dublin, Ireland" />

        <span v-if="error" class="error">{{ error }}</span>

        <button class="btn" type="submit" :disabled="loading">
          {{ loading ? 'Creating…' : 'Begin Interview' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import api from '../api';

const router = useRouter();
const loading = ref(false);
const error = ref('');

const form = reactive({ name: '', dob: '', birthplace: '' });

async function createSubject() {
  loading.value = true;
  error.value = '';
  try {
    const { data } = await api.post('/subjects', form);
    router.push(`/interview/${data._id}`);
  } catch (err) {
    error.value = err.response?.data?.error || 'Failed to create subject. Is the API running?';
  } finally {
    loading.value = false;
  }
}
</script>
