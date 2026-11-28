/**
 * Exercise text, adapted from the Pastebin solution in the primer.
 */
import type { PartId } from './capacity';

export const TRAFFIC_LEVELS = [
  { value: 1, label: 'Average' },
  { value: 10, label: '10 times' },
  { value: 100, label: '100 times' },
];

export const PARTS: { id: PartId; label: string; tradeoff: string }[] = [
  {
    id: 'cdn',
    label: 'DNS and CDN',
    tradeoff: 'A CDN brings content closer to users. It costs money and can serve stale content.',
  },
  {
    id: 'lb',
    label: 'Load balancer',
    tradeoff: 'A balancer lets you add servers. Those servers should keep no sessions.',
  },
  {
    id: 'cache',
    label: 'Memory cache',
    tradeoff: 'A cache takes popular reads. Keeping it fresh is hard.',
  },
  {
    id: 'replicas',
    label: 'Read replicas',
    tradeoff: 'Replicas add read capacity. They can lag behind the primary and lose recent data.',
  },
];

export const TRADEOFF_PROMPT = 'Switch a part on or off to see its trade-off.';

export const INTERVIEW_STEPS = [
  {
    value: 0,
    label: 'Scope',
    points: [
      'A user pastes text and gets a short link. Another user opens it.',
      'There are 10 million users, with 10 reads for each write.',
      'Each month brings 10 million writes and 100 million reads.',
    ],
  },
  {
    value: 1,
    label: 'Design',
    points: [
      'A client calls a web server with a write API and a read API.',
      'A SQL database holds paste details.',
      'An object store holds paste text.',
    ],
  },
  {
    value: 2,
    label: 'Core',
    points: [
      'Hash the IP address and time with MD5.',
      'Encode it with Base 62 and keep 7 characters.',
      'Delete expired pastes with a regular scan.',
      'Count visits with MapReduce over the logs.',
    ],
  },
  {
    value: 3,
    label: 'Scale',
    points: [
      'Find the bottleneck, fix it and measure again.',
      'Add a load balancer and more servers.',
      'Add a memory cache and read replicas.',
      'Serve popular content through a CDN.',
    ],
  },
];
