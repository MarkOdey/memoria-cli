<template>
  <div>
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">
      <h1>Biography</h1>
      <div style="display: flex; gap: 0.75rem;">
        <button class="btn btn-secondary" @click="generateStory" :disabled="loading">
          {{ story ? 'Refresh' : 'Generate' }}
        </button>
        <RouterLink :to="`/interview/${subjectId}`" class="btn">Continue Interview</RouterLink>
      </div>
    </div>

    <div v-if="loading" class="card muted" style="text-align: center; padding: 3rem;">
      Synthesizing biography… this may take a moment.
    </div>

    <div v-else-if="error" class="card">
      <span class="error">{{ error }}</span>
    </div>

    <div v-else-if="story" class="card">
      <p class="narrative">{{ story }}</p>
    </div>

    <div v-else class="card muted" style="text-align: center; padding: 3rem;">
      Click "Generate" to synthesize a biography from the interview answers so far.
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { useSubjectStore } from '../stores/subject';

const route = useRoute();
const store = useSubjectStore();

const subjectId = route.params.subjectId;
const story = ref(store.story);
const loading = ref(false);
const error = ref('');

async function generateStory() {
  loading.value = true;
  error.value = '';
  try {
    story.value = await store.fetchStory(subjectId);
  } catch (err) {
    error.value = err.response?.data?.error || 'Failed to generate story.';
  } finally {
    loading.value = false;
  }
}
</script>
