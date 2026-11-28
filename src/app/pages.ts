/**
 * Which page component and footer note belong to each route.
 */
import type { Component } from 'svelte';
import AppendixPage from '$features/appendix/AppendixPage.svelte';
import LabPage from '$features/lab/LabPage.svelte';
import LessonPage from '$features/lesson/LessonPage.svelte';
import MapPage from '$features/map/MapPage.svelte';
import NotFoundPage from '$features/not-found/NotFoundPage.svelte';
import OodPage from '$features/ood/OodPage.svelte';
import QuestionsPage from '$features/questions/QuestionsPage.svelte';
import ReviewPage from '$features/review/ReviewPage.svelte';
import TopicsPage from '$features/topics/TopicsPage.svelte';
import type { RouteId } from '$shared/router/route';

export const PAGES: Record<RouteId, { component: Component; note?: string }> = {
  map: { component: MapPage },
  topics: { component: TopicsPage, note: 'Full text adapted from the primer.' },
  lesson: {
    component: LessonPage,
    note: 'The simulator is a teaching model with simplified speeds and limits.',
  },
  lab: { component: LabPage, note: 'Load limits are a simplified teaching model.' },
  questions: { component: QuestionsPage, note: 'Solutions adapted from the primer.' },
  ood: { component: OodPage, note: 'Reference code adapted from the primer.' },
  review: { component: ReviewPage },
  appendix: { component: AppendixPage },
  'not-found': { component: NotFoundPage },
};
