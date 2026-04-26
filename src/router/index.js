import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import InterviewView from '../views/InterviewView.vue';
import StoryView from '../views/StoryView.vue';

const routes = [
  { path: '/', component: HomeView },
  { path: '/interview/:subjectId', component: InterviewView },
  { path: '/story/:subjectId', component: StoryView },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
