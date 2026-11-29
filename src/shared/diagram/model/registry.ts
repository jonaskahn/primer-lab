/** Visuals shared by topic, practice and object-design lessons, bound by lesson/block id. */
import { DIAGRAMS as ORIGINAL } from '../diagram';
import { DIAGRAMS as EDITORIAL } from './diagram';
import { SOLUTION_DIAGRAMS as FLOW } from '$shared/content/model/diagrams';
import { TOPOLOGIES } from '$shared/three/topology';
import data from '$shared/content/data/path.json';
import type { LearningPath } from '$shared/content/model/path';

const CHAPTERS = (data as unknown as LearningPath).chapters;

export interface VisualBinding {
  on: string;
  kind: 'editorial' | 'flow' | 'topology' | 'shared';
  id: string;
}

const binding = (on: string, kind: VisualBinding['kind'], id: string): VisualBinding => ({
  on,
  kind,
  id,
});

/** Reference and catalogue pages intentionally have no diagram. */
export const NO_VISUAL = new Set([
  'learn:lesson',
  'learn:map',
  'reference:additional-system-design-interview-questions',
  'reference:real-world-architectures',
  'reference:company-architectures',
  'reference:company-engineering-blogs',
]);

export const BINDINGS: VisualBinding[] = [
  binding('learn:system-design-topics-start-here', 'editorial', 'request'),
  binding('learn:approach', 'editorial', 'approach-steps'),
  binding('learn:performance-vs-scalability', 'editorial', 'perf-vs-scale'),
  binding('learn:latency-vs-throughput', 'editorial', 'latency-throughput'),
  binding('learn:availability-vs-consistency/cap-theorem', 'editorial', 'cap-choice'),
  binding('learn:availability-vs-consistency/cap-theorem', 'topology', 'cap'),
  binding('learn:consistency-patterns/eventual-consistency', 'topology', 'replica-lag'),
  binding('learn:availability-patterns/visualize', 'editorial', 'replication'),
  binding('learn:availability-patterns/visualize', 'topology', 'replication'),
  binding('learn:content-delivery-network/visualize', 'editorial', 'cdn-edge'),
  binding('learn:content-delivery-network/visualize', 'topology', 'cdn'),
  binding('learn:availability-patterns/fail-over', 'topology', 'failover'),
  binding('learn:domain-name-system', 'topology', 'dns'),
  binding('learn:load-balancer', 'editorial', 'request'),
  binding('learn:reverse-proxy-web-server', 'editorial', 'reverse-proxy'),
  binding('learn:application-layer', 'editorial', 'microservices-call'),
  binding('learn:database/master-slave-replication', 'editorial', 'replication'),
  binding('learn:database/master-slave-replication', 'topology', 'replication'),
  binding('learn:database/master-master-replication', 'editorial', 'master-master'),
  binding('learn:database/master-master-replication', 'topology', 'failover'),
  binding('learn:database/federation', 'editorial', 'federation'),
  binding('learn:database/sharding', 'topology', 'sharding'),
  binding('learn:cache/visualize', 'editorial', 'cache-flow'),
  binding('learn:cache/visualize', 'topology', 'cache-aside'),
  binding('learn:cache/when-to-update-the-cache', 'editorial', 'cache-flow'),
  binding('learn:cache/when-to-update-the-cache', 'topology', 'cache-aside'),
  binding('learn:cache/write-through', 'editorial', 'cache-writes'),
  binding('learn:cache/write-behind-write-back', 'editorial', 'cache-writes'),
  binding('learn:cache/refresh-ahead', 'editorial', 'cache-writes'),
  binding('learn:asynchronism/message-queues', 'editorial', 'queue'),
  binding('learn:asynchronism/back-pressure', 'topology', 'backpressure'),
  binding('learn:communication', 'editorial', 'protocol-layers'),
  binding('learn:security', 'editorial', 'tls-termination'),
  ...[
    'pastebin',
    'twitter',
    'web_crawler',
    'mint',
    'social_graph',
    'query_cache',
    'sales_rank',
    'scaling_aws',
  ].map((id) => binding(`practice:${id}`, 'flow', id)),
  binding('object:hash_table', 'editorial', 'hash-table'),
  binding('object:lru_cache', 'editorial', 'lru-cache'),
  binding('object:call_center', 'editorial', 'call-routing'),
  binding('object:deck_of_cards', 'editorial', 'deck-structure'),
  binding('object:parking_lot', 'editorial', 'parking-lot'),
  binding('object:online_chat', 'editorial', 'chat-rooms'),
  binding('reference:latency-numbers-every-programmer-should-know', 'shared', 'latency-ladder'),
  binding('reference:powers-of-two-table', 'editorial', 'powers-bars'),
];

/** Returns the visual bound to a lesson or one of its blocks. */
export function visualFor(key: string): VisualBinding | undefined {
  return BINDINGS.find((item) => item.on === key);
}

/** All visual families bound to a lesson or block, in authoring order. */
export function blockVisuals(lessonId: string, blockId: string): VisualBinding[] {
  const keys = [
    `${lessonId}/${blockId}`,
    `${lessonId}/visualize`,
    `learn:${lessonId}/${blockId}`,
    `learn:${lessonId}/visualize`,
    `learn:${lessonId}`,
    lessonId,
  ];
  const out: VisualBinding[] = [];
  const seen = new Set<string>();
  for (const key of keys) {
    for (const visual of BINDINGS.filter((item) => item.on === key)) {
      const identity = `${visual.kind}:${visual.id}`;
      if (seen.has(identity)) continue;
      seen.add(identity);
      out.push(visual);
    }
  }
  return out;
}

/** Looks up a block visual, falling back to the lesson-level binding. */
export function blockVisual(lessonId: string, blockId: string): VisualBinding | undefined {
  return blockVisuals(lessonId, blockId)[0];
}

/** Resolves a visual id to its renderable spec. */
export function findVisual(binding: VisualBinding | undefined) {
  if (!binding || binding.kind === 'shared') return undefined;
  if (binding.kind === 'editorial') {
    return [...ORIGINAL, ...EDITORIAL].find((spec) => spec.id === binding.id);
  }
  if (binding.kind === 'flow') return FLOW.find((spec) => spec.id === binding.id);
  return TOPOLOGIES.find((spec) => spec.id === binding.id);
}

/** Machine proof that every lesson has a visual or is explicitly exempt. */
export function visualProblems(): string[] {
  const problems: string[] = [];
  const lessonKeys = new Set<string>();
  for (const chapter of CHAPTERS) {
    for (const lesson of chapter.lessons) {
      const prefix =
        lesson.kind === 'question'
          ? 'practice'
          : lesson.kind === 'ood'
            ? 'object'
            : lesson.kind === 'reference'
              ? 'reference'
              : 'learn';
      const key = `${prefix}:${lesson.id}`;
      lessonKeys.add(key);
      if (NO_VISUAL.has(key)) continue;
      if (!BINDINGS.some((item) => item.on === key || item.on.startsWith(`${key}/`))) {
        problems.push(`${key}: no visual binding`);
      }
    }
  }
  for (const item of BINDINGS) {
    if (item.kind !== 'shared' && !findVisual(item))
      problems.push(`${item.on}: missing ${item.kind} ${item.id}`);
    const key = item.on.split('/')[0] ?? '';
    if (!lessonKeys.has(key)) problems.push(`${item.on}: binding has no lesson`);
  }
  const seen = new Set<string>();
  for (const item of BINDINGS) {
    const key = `${item.kind}:${item.on}`;
    if (seen.has(key)) problems.push(`${key}: duplicate binding`);
    seen.add(key);
  }
  return problems;
}
