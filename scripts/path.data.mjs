/**
 * The authored learning path. Every lesson name must match a generated topic or solution id; the
 * generator fails loudly when the source changes.
 */

export const CHAPTERS = [
  {
    id: 'orient',
    title: 'Orient yourself',
    lead: 'Learn what system design is and how to answer an open-ended question.',
    lessons: [
      { id: 'system-design-topics-start-here', title: 'Start here' },
      { id: 'approach', title: 'How to approach a question' },
      { id: 'lesson', title: 'Load balancer lesson', kind: 'lesson' },
      { id: 'map', title: 'Follow one request', kind: 'map' },
    ],
  },
  {
    id: 'foundations',
    title: 'Foundations',
    lead: 'The trade-offs behind every design decision.',
    lessons: [
      { id: 'performance-vs-scalability' },
      { id: 'latency-vs-throughput' },
      { id: 'availability-vs-consistency' },
      { id: 'consistency-patterns' },
      { id: 'availability-patterns' },
    ],
  },
  {
    id: 'edge',
    title: 'At the edge',
    lead: 'Move work close to the user before it reaches your servers.',
    lessons: [
      { id: 'domain-name-system' },
      { id: 'content-delivery-network' },
      { id: 'load-balancer' },
      { id: 'reverse-proxy-web-server' },
    ],
  },
  {
    id: 'core',
    title: 'Core systems',
    lead: 'The parts that hold data and keep work moving.',
    lessons: [
      { id: 'application-layer' },
      { id: 'database' },
      { id: 'cache' },
      { id: 'asynchronism' },
    ],
  },
  {
    id: 'network',
    title: 'Network and safety',
    lead: 'How services talk, and how to keep them safe.',
    lessons: [{ id: 'communication' }, { id: 'security' }],
  },
  {
    id: 'practice',
    title: 'Practice',
    lead: 'Work through the eight interview designs, one question at a time.',
    kind: 'questions',
    lessons: [
      'pastebin',
      'twitter',
      'web_crawler',
      'mint',
      'social_graph',
      'query_cache',
      'sales_rank',
      'scaling_aws',
    ].map((id) => ({ id, kind: 'question' })),
  },
  {
    id: 'object',
    title: 'Object design',
    lead: 'Six small design problems with reference code.',
    kind: 'ood',
    lessons: [
      'hash_table',
      'lru_cache',
      'call_center',
      'deck_of_cards',
      'parking_lot',
      'online_chat',
    ].map((id) => ({ id, kind: 'ood' })),
  },
  {
    id: 'reference',
    title: 'Reference',
    lead: 'Numbers, extra questions and reading for later.',
    kind: 'reference',
    lessons: [
      'powers-of-two-table',
      'latency-numbers-every-programmer-should-know',
      'additional-system-design-interview-questions',
      'real-world-architectures',
      'company-architectures',
      'company-engineering-blogs',
    ].map((id) => ({ id, kind: 'reference' })),
  },
];

/** Splits deep topic sections at their nested headings so no screen exceeds ~450 words. */
export const BLOCK_BOUNDARIES = {
  database: [
    'master-slave-replication',
    'master-master-replication',
    'federation',
    'sharding',
    'denormalization',
    'sql-tuning',
    'nosql',
    'key-value-store',
    'document-store',
    'wide-column-store',
    'graph-database',
    'sql-or-nosql',
  ],
  cache: [
    'application-caching',
    'when-to-update-the-cache',
    'cache-aside',
    'write-through',
    'write-behind-write-back',
    'refresh-ahead',
  ],
  communication: [
    'hypertext-transfer-protocol-http',
    'transmission-control-protocol-tcp',
    'user-datagram-protocol-udp',
    'remote-procedure-call-rpc',
    'representational-state-transfer-rest',
    'rpc-and-rest-calls-comparison',
  ],
  'availability-patterns': ['fail-over', 'replication', 'availability-in-numbers'],
  'availability-vs-consistency': ['cap-theorem'],
  'load-balancer': ['layer-4-load-balancing', 'layer-7-load-balancing', 'horizontal-scaling'],
};

/** Plain-language video takeaways, ported from each lecture's topic in the primer. */
export const VIDEO_NOTES = {
  '-W9F__D3oY4':
    'This lecture introduces vertical and horizontal scaling, caching, load balancing, replication and partitioning. It is a broad first pass; the lessons here explain each idea in detail.',
  ZgdS0EUmn70:
    'An interview is a conversation you lead. State assumptions, sketch a high-level design, dive into a few components and then address bottlenecks.',
  'k-Yaq8AHlFA':
    'CAP explains why a partitioned system must choose between consistent reads and available reads. Networks fail, so partition tolerance is not optional.',
  kKjm4ehYiMs:
    'Scaling means adding clones, splitting data, caching hot reads and moving slow work to queues. Each step trades complexity for capacity.',
  qI_g07C_Q5I:
    'NoSQL stores trade relational queries and joins for simpler scaling. Choose the data model that matches access patterns.',
  '1KRYH75wgy4':
    'Back-of-the-envelope estimates turn vague capacity questions into numbers you can design against.',
  PE4gwstWhmc:
    "Dropbox's growth shows why object storage, deduplication and careful metadata design matter at large scale.",
  b1e4t2k2KJY:
    'A stock exchange needs ordered matching, low latency and strict correctness under bursts of orders.',
  '5cKTP36HVgI':
    'Twitter moved timeline reads into caches and fan-out services so writes could reach many followers efficiently.',
  z8LU0Cj6BOU:
    'Operations at scale depend on visibility, gradual rollouts and the ability to isolate failing components.',
  w5WVu624fY8:
    'YouTube separates serving from storage and relies on CDNs for the bulk of video traffic.',
};

/**
 * The authored facet schema. Each lesson's enrichment markdown file carries these sections in
 * order; the builder turns each into a real path block with a stable reserved id. `budget` is the
 * word ceiling enforced at build time. `required` facets must be present in every enrichment file.
 */
export const FACETS = [
  { id: 'keypoints', heading: 'Key points', title: 'Key points', required: true, budget: 90 },
  { id: 'explain', heading: 'What it is', title: 'What it is', required: true, budget: 120 },
  { id: 'how', heading: 'How it works', title: 'How it works', required: true, budget: 160 },
  {
    id: 'visualize',
    heading: 'The picture',
    title: 'The picture',
    required: false,
    budget: 40,
  },
  { id: 'why', heading: 'Why it exists', title: 'Why it exists', required: true, budget: 160 },
  { id: 'when', heading: 'When to use it', title: 'When to use it', required: true, budget: 120 },
  {
    id: 'example',
    heading: 'A real example',
    title: 'A real example',
    required: true,
    budget: 160,
  },
  { id: 'resources', heading: 'Read more', title: 'Read more', required: false, budget: 80 },
];
