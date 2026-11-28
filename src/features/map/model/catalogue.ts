/**
 * Course topics, solved interview questions and study timelines, adapted from the primer.
 */
import { hrefFor, hrefForParam } from '$shared/router/route';

export interface Link {
  label: string;
  href: string;
}

export interface TopicGroup {
  title: string;
  links: Link[];
}

const section = (label: string, anchor: string): Link => ({
  label,
  href: hrefForParam('topics', 'section', anchor),
});
const solution = (label: string, folder: string): Link =>
  folder === 'pastebin'
    ? { label, href: hrefFor('lab') }
    : { label, href: hrefForParam('questions', 'name', folder) };

export const TOPIC_GROUPS: TopicGroup[] = [
  {
    title: 'Foundations',
    links: [
      section('Performance and scalability', 'performance-vs-scalability'),
      section('Latency and throughput', 'latency-vs-throughput'),
      section('Availability and consistency', 'availability-vs-consistency'),
      section('Consistency patterns', 'consistency-patterns'),
      section('Availability patterns', 'availability-patterns'),
    ],
  },
  {
    title: 'Edge',
    links: [
      section('Domain name system', 'domain-name-system'),
      section('Content delivery network', 'content-delivery-network'),
      { label: 'Load balancer', href: hrefFor('lesson') },
      section('Reverse proxy', 'reverse-proxy-web-server'),
    ],
  },
  {
    title: 'Core',
    links: [
      section('Application layer', 'application-layer'),
      section('Database', 'database'),
      section('Cache', 'cache'),
      section('Asynchronism', 'asynchronism'),
    ],
  },
  {
    title: 'Network and safety',
    links: [section('Communication protocols', 'communication'), section('Security', 'security')],
  },
];

export const QUESTION_COLUMNS: Link[][] = [
  [
    { label: 'Pastebin or Bit.ly', href: hrefFor('lab') },
    solution('Twitter timeline and search', 'twitter'),
  ],
  [solution('Web crawler', 'web_crawler'), solution('Mint.com', 'mint')],
  [
    solution('Social network data structures', 'social_graph'),
    solution('Search engine key-value store', 'query_cache'),
  ],
  [
    solution('Amazon sales ranking', 'sales_rank'),
    solution('Millions of users on AWS', 'scaling_aws'),
  ],
];

export type TimelineId = 'short' | 'medium' | 'long';

export const TIMELINES: { value: TimelineId; label: string; advice: string }[] = [
  {
    value: 'short',
    label: 'Short',
    advice: 'Read widely across the topics and solve some of the questions.',
  },
  {
    value: 'medium',
    label: 'Medium',
    advice: 'Read widely, go deeper in places and solve many of the questions.',
  },
  {
    value: 'long',
    label: 'Long',
    advice: 'Read widely, go much deeper and solve most of the questions.',
  },
];
