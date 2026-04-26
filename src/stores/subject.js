import { defineStore } from 'pinia';
import api from '../api';

export const useSubjectStore = defineStore('subject', {
  state: () => ({
    currentSubject: null,
    currentQuestion: null,
    story: null,
  }),

  actions: {
    async fetchNextQuestion(subjectId) {
      const { data } = await api.get(`/questions/${subjectId}/next`);
      this.currentQuestion = data;
    },

    async submitAnswer({ questionId, subjectId, answeredBy, text }) {
      await api.post('/answers', { questionId, subjectId, answeredBy, text });
      await this.fetchNextQuestion(subjectId);
    },

    async fetchStory(subjectId) {
      const { data } = await api.get(`/story/${subjectId}`);
      this.story = data.story;
      return data.story;
    },
  },
});
