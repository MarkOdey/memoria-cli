<template>
  <div>
    <div v-if="loadingQuestion" class="muted">Loading question…</div>

    <div v-else-if="!question">
      <div class="card" style="text-align: center; padding: 3rem;">
        <h2>All caught up!</h2>
        <p class="muted" style="margin-bottom: 1.5rem;">
          No more questions right now. You can read the story or come back later.
        </p>
        <RouterLink :to="`/story/${subjectId}`" class="btn">Read Biography</RouterLink>
      </div>
    </div>

    <div v-else>
      <span class="topic-badge">{{ question.topic }}</span>
      <div class="card">
        <h2 style="margin-bottom: 1.5rem;">{{ question.text }}</h2>
        <form @submit.prevent="submitAnswer">
          <label for="answer">Your answer</label>
          <textarea
            id="answer"
            v-model="answerText"
            placeholder="Take your time…"
            rows="5"
            required
          ></textarea>

          <span v-if="error" class="error">{{ error }}</span>

          <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
            <button class="btn" type="submit" :disabled="submitting">
              {{ submitting ? 'Saving…' : 'Submit Answer' }}
            </button>
            <RouterLink :to="`/story/${subjectId}`" class="btn btn-secondary">
              Read Story So Far
            </RouterLink>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useSubjectStore } from '../stores/subject';
import { storeToRefs } from 'pinia';

const route = useRoute();
const store = useSubjectStore();
const { currentQuestion: question } = storeToRefs(store);

const subjectId = route.params.subjectId;
const answerText = ref('');
const submitting = ref(false);
const loadingQuestion = ref(true);
const error = ref('');

onMounted(async () => {
  await store.fetchNextQuestion(subjectId);
  loadingQuestion.value = false;
});

async function submitAnswer() {
  if (!answerText.value.trim()) return;
  submitting.value = true;
  error.value = '';
  try {
    await store.submitAnswer({
      questionId: question.value._id,
      subjectId,
      answeredBy: 'subject',
      text: answerText.value.trim(),
    });
    answerText.value = '';
  } catch (err) {
    error.value = err.response?.data?.error || 'Failed to submit answer.';
  } finally {
    submitting.value = false;
  }
}
</script>
