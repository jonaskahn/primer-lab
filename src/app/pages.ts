/**
 * Which page component and footer note belong to each route.
 */
import type { Component } from 'svelte';
import AppendixPage from '$features/appendix/AppendixPage.svelte';
import LabPage from '$features/lab/LabPage.svelte';
import LessonPage from '$features/lesson/LessonPage.svelte';
import MapPage from '$features/map/MapPage.svelte';
import NotFoundPage from '$features/not-found/NotFoundPage.svelte';
import ItemPage from '$features/path/ItemPage.svelte';
import LearnPage from '$features/path/LearnPage.svelte';
import PathPage from '$features/path/PathPage.svelte';
import OodPage from '$features/ood/OodPage.svelte';
import QuestionsPage from '$features/questions/QuestionsPage.svelte';
import ReviewPage from '$features/review/ReviewPage.svelte';
import TopicsPage from '$features/topics/TopicsPage.svelte';
import type { RouteId } from '$shared/router/route';

export const PAGES: Record<RouteId, { component: Component; note?: string }> = {
  map: { component: MapPage },
  path: { component: PathPage },
  learn: { component: LearnPage },
  practice: { component: ItemPage },
  object: { component: ItemPage },
  reference: { component: ItemPage },
  glossary: { component: ItemPage },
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
