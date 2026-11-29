/**
 * Typed source for the redrawn solution diagrams. Coordinates are in the viewBox grid and
 * follow the same left-to-right request flow in every solution.
 */

export type DiagramNodeKind = 'client' | 'service' | 'store' | 'cache' | 'queue' | 'external';

export interface DiagramNode {
  id: string;
  label: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  kind?: DiagramNodeKind;
  /** The one focal node in a figure gets the red accent. */
  focal?: boolean;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  /** Dashed lines describe reads, analytics and other secondary paths. */
  secondary?: boolean;
  /** The autoplay token follows highlighted edges only. */
  flow?: boolean;
  labelDx?: number;
  labelDy?: number;
}

export interface DiagramSpec {
  id: string;
  title: string;
  summary: string;
  width: number;
  height: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  on?: string[];
}

const box = (
  x: number,
  y: number,
  width = 180,
  height = 56,
): Pick<DiagramNode, 'x' | 'y' | 'width' | 'height'> => ({
  x,
  y,
  width,
  height,
});

/** Eight solution architectures, drawn from the prose in each solution README. */
export const DIAGRAMS: DiagramSpec[] = [
  {
    id: 'pastebin_basic',
    title: 'Pastebin: core write and read path',
    summary: 'A client writes through the web server to SQL; reads come back through the read API.',
    width: 900,
    height: 420,
    nodes: [
      { id: 'client', label: 'Client', kind: 'client', ...box(40, 30) },
      { id: 'web', label: 'Web server', ...box(360, 30) },
      { id: 'write', label: 'Write API', ...box(220, 150) },
      { id: 'read', label: 'Read API', ...box(560, 150) },
      { id: 'sql', label: 'SQL', kind: 'store', focal: true, ...box(220, 290) },
      { id: 'cache', label: 'Object store', kind: 'store', ...box(560, 290) },
    ],
    edges: [
      { from: 'client', to: 'web', flow: true },
      { from: 'web', to: 'write', flow: true },
      { from: 'web', to: 'read', flow: true },
      { from: 'write', to: 'sql', flow: true },
      { from: 'read', to: 'cache', flow: true },
    ],
  },
  {
    id: 'pastebin',
    title: 'Pastebin at scale',
    summary:
      'DNS, CDN and a load balancer sit in front of the web tier; caches and replicas sit behind it.',
    width: 1080,
    height: 640,
    nodes: [
      { id: 'client', label: 'Client', kind: 'client', ...box(40, 30) },
      { id: 'dns', label: 'DNS', kind: 'external', ...box(360, 30) },
      { id: 'cdn', label: 'CDN', kind: 'external', ...box(680, 30) },
      { id: 'lb', label: 'Load balancer', ...box(360, 150) },
      { id: 'web', label: 'Web server', ...box(360, 270) },
      { id: 'write', label: 'Write API', ...box(160, 390) },
      { id: 'read', label: 'Read API', ...box(560, 390) },
      { id: 'cache', label: 'Memory cache', kind: 'cache', focal: true, ...box(560, 510) },
      { id: 'master', label: 'SQL master', kind: 'store', ...box(160, 510) },
      { id: 'replicas', label: 'SQL replicas', kind: 'store', ...box(860, 510) },
    ],
    edges: [
      { from: 'client', to: 'dns', flow: true },
      { from: 'client', to: 'cdn', secondary: true },
      { from: 'client', to: 'lb', flow: true },
      { from: 'lb', to: 'web', flow: true },
      { from: 'web', to: 'write', flow: true },
      { from: 'web', to: 'read', flow: true },
      { from: 'write', to: 'master', flow: true },
      { from: 'read', to: 'cache', flow: true },
      { from: 'cache', to: 'replicas', secondary: true },
      { from: 'cdn', to: 'replicas', secondary: true },
    ],
  },
  {
    id: 'twitter_basic',
    title: 'Twitter: core services',
    summary: 'Read and write APIs fan out to timeline, search and object storage.',
    width: 1080,
    height: 600,
    nodes: [
      { id: 'client', label: 'Client', kind: 'client', ...box(40, 30) },
      { id: 'web', label: 'Web server', ...box(440, 30) },
      { id: 'read', label: 'Read API', ...box(180, 160) },
      { id: 'write', label: 'Write API', ...box(500, 160) },
      { id: 'search', label: 'Search API', ...box(820, 160) },
      { id: 'timeline', label: 'Timeline service', ...box(180, 290) },
      { id: 'fanout', label: 'Fan out service', ...box(500, 290) },
      { id: 'searchsvc', label: 'Search service', ...box(820, 290) },
      { id: 'cache', label: 'Memory cache', kind: 'cache', focal: true, ...box(180, 430) },
      { id: 'mysql', label: 'MySQL', kind: 'store', ...box(500, 430) },
      { id: 'object', label: 'Object store', kind: 'store', ...box(820, 430) },
    ],
    edges: [
      { from: 'client', to: 'web', flow: true },
      { from: 'web', to: 'read', flow: true },
      { from: 'web', to: 'write', flow: true },
      { from: 'web', to: 'search', secondary: true },
      { from: 'read', to: 'timeline', flow: true },
      { from: 'write', to: 'fanout', flow: true },
      { from: 'search', to: 'searchsvc', flow: true },
      { from: 'timeline', to: 'cache', flow: true },
      { from: 'fanout', to: 'mysql', flow: true },
      { from: 'fanout', to: 'object', secondary: true },
    ],
  },
  {
    id: 'twitter',
    title: 'Twitter at scale',
    summary:
      'Timeline reads are cached; writes fan out to the user graph, notifications and object storage.',
    width: 1180,
    height: 680,
    nodes: [
      { id: 'client', label: 'Client', kind: 'client', ...box(40, 30) },
      { id: 'web', label: 'Web server', ...box(480, 30) },
      { id: 'read', label: 'Read API', ...box(200, 160) },
      { id: 'write', label: 'Write API', ...box(560, 160) },
      { id: 'search', label: 'Search API', ...box(920, 160) },
      { id: 'timeline', label: 'Timeline service', ...box(200, 300) },
      { id: 'fanout', label: 'Fan out service', focal: true, ...box(560, 300) },
      { id: 'searchsvc', label: 'Search service', ...box(920, 300) },
      { id: 'usergraph', label: 'User graph service', ...box(760, 420) },
      { id: 'notification', label: 'Notification service', ...box(760, 530) },
      { id: 'cache', label: 'Memory cache', kind: 'cache', ...box(200, 440) },
      { id: 'mysql', label: 'MySQL', kind: 'store', ...box(440, 570) },
      { id: 'object', label: 'Object store', kind: 'store', ...box(920, 570) },
    ],
    edges: [
      { from: 'client', to: 'web', flow: true },
      { from: 'web', to: 'read', flow: true },
      { from: 'web', to: 'write', flow: true },
      { from: 'web', to: 'search', secondary: true },
      { from: 'read', to: 'timeline', flow: true },
      { from: 'write', to: 'fanout', flow: true },
      { from: 'search', to: 'searchsvc', flow: true },
      { from: 'timeline', to: 'cache', flow: true },
      { from: 'fanout', to: 'usergraph', flow: true },
      { from: 'fanout', to: 'notification', flow: true },
      { from: 'fanout', to: 'object', secondary: true },
      { from: 'cache', to: 'mysql', secondary: true },
    ],
  },
  {
    id: 'web_crawler_basic',
    title: 'Web crawler: core loop',
    summary: 'The crawler visits a URL, stores the page, and sends links back to the frontier.',
    width: 900,
    height: 460,
    nodes: [
      { id: 'seed', label: 'Seed URLs', kind: 'client', ...box(40, 40) },
      { id: 'frontier', label: 'URL frontier', kind: 'queue', focal: true, ...box(340, 40) },
      { id: 'fetcher', label: 'Fetcher', ...box(640, 40) },
      { id: 'parser', label: 'Parser', ...box(640, 210) },
      { id: 'store', label: 'Document store', kind: 'store', ...box(340, 210) },
      { id: 'dupes', label: 'Duplicate check', kind: 'cache', ...box(40, 210) },
    ],
    edges: [
      { from: 'seed', to: 'frontier', flow: true },
      { from: 'frontier', to: 'fetcher', flow: true },
      { from: 'fetcher', to: 'parser', flow: true },
      { from: 'parser', to: 'store', flow: true },
      { from: 'parser', to: 'dupes', secondary: true },
      { from: 'dupes', to: 'frontier', secondary: true },
    ],
  },
  {
    id: 'web_crawler',
    title: 'Web crawler at scale',
    summary:
      'Prioritised frontiers keep fetchers busy while duplicate checks and caches reduce repeat work.',
    width: 1080,
    height: 620,
    nodes: [
      { id: 'seed', label: 'Seed URLs', kind: 'client', ...box(40, 40) },
      { id: 'frontier', label: 'Priority frontier', kind: 'queue', focal: true, ...box(340, 40) },
      { id: 'fetchers', label: 'Fetchers', ...box(720, 40) },
      { id: 'dns', label: 'DNS cache', kind: 'cache', ...box(720, 180) },
      { id: 'parser', label: 'Parser', ...box(720, 320) },
      { id: 'dupes', label: 'Duplicate check', kind: 'cache', ...box(400, 320) },
      { id: 'store', label: 'Document store', kind: 'store', ...box(40, 320) },
      { id: 'queue', label: 'Link queue', kind: 'queue', ...box(400, 480) },
    ],
    edges: [
      { from: 'seed', to: 'frontier', flow: true },
      { from: 'frontier', to: 'fetchers', flow: true },
      { from: 'fetchers', to: 'dns', secondary: true },
      { from: 'fetchers', to: 'parser', flow: true },
      { from: 'parser', to: 'store', flow: true },
      { from: 'parser', to: 'dupes', flow: true },
      { from: 'dupes', to: 'queue', secondary: true },
      { from: 'queue', to: 'frontier', secondary: true },
    ],
  },
  {
    id: 'mint_basic',
    title: 'Mint: account aggregation',
    summary: 'The user asks for accounts; the service pulls bank data and stores a unified view.',
    width: 900,
    height: 420,
    nodes: [
      { id: 'client', label: 'Client', kind: 'client', ...box(40, 30) },
      { id: 'api', label: 'API server', ...box(360, 30) },
      { id: 'worker', label: 'Account worker', ...box(360, 170) },
      { id: 'bank', label: 'Bank', kind: 'external', focal: true, ...box(680, 170) },
      { id: 'db', label: 'Account DB', kind: 'store', ...box(360, 310) },
    ],
    edges: [
      { from: 'client', to: 'api', flow: true },
      { from: 'api', to: 'worker', flow: true },
      { from: 'worker', to: 'bank', flow: true },
      { from: 'worker', to: 'db', flow: true },
    ],
  },
  {
    id: 'mint',
    title: 'Mint at scale',
    summary: 'A job queue separates interactive requests from slow bank updates and enrichment.',
    width: 1080,
    height: 580,
    nodes: [
      { id: 'client', label: 'Client', kind: 'client', ...box(40, 40) },
      { id: 'api', label: 'API server', ...box(360, 40) },
      { id: 'queue', label: 'Job queue', kind: 'queue', focal: true, ...box(720, 40) },
      { id: 'workers', label: 'Bank workers', ...box(720, 200) },
      { id: 'bank', label: 'Banks', kind: 'external', ...box(720, 360) },
      { id: 'cache', label: 'Account cache', kind: 'cache', ...box(360, 200) },
      { id: 'db', label: 'Account DB', kind: 'store', ...box(360, 360) },
      { id: 'enrich', label: 'Categorisation', ...box(40, 360) },
    ],
    edges: [
      { from: 'client', to: 'api', flow: true },
      { from: 'api', to: 'cache', flow: true },
      { from: 'api', to: 'queue', flow: true },
      { from: 'queue', to: 'workers', flow: true },
      { from: 'workers', to: 'bank', flow: true },
      { from: 'workers', to: 'db', flow: true },
      { from: 'db', to: 'enrich', secondary: true },
    ],
  },
  {
    id: 'social_graph_basic',
    title: 'Social graph: core services',
    summary: 'Friend recommendations walk the graph and rank candidates before returning them.',
    width: 900,
    height: 420,
    nodes: [
      { id: 'client', label: 'Client', kind: 'client', ...box(40, 30) },
      { id: 'api', label: 'Graph API', ...box(360, 30) },
      { id: 'builder', label: 'Graph builder', ...box(360, 170) },
      { id: 'friends', label: 'Friend service', ...box(680, 170) },
      { id: 'ranking', label: 'Ranking service', focal: true, ...box(360, 310) },
      { id: 'store', label: 'Graph store', kind: 'store', ...box(680, 310) },
    ],
    edges: [
      { from: 'client', to: 'api', flow: true },
      { from: 'api', to: 'builder', flow: true },
      { from: 'builder', to: 'friends', flow: true },
      { from: 'friends', to: 'ranking', flow: true },
      { from: 'ranking', to: 'store', flow: true },
    ],
  },
  {
    id: 'social_graph',
    title: 'Social graph at scale',
    summary: 'An event queue updates the graph store while cached friend lists serve reads.',
    width: 1080,
    height: 580,
    nodes: [
      { id: 'client', label: 'Client', kind: 'client', ...box(40, 40) },
      { id: 'api', label: 'Graph API', ...box(360, 40) },
      { id: 'events', label: 'Event queue', kind: 'queue', ...box(720, 40) },
      { id: 'workers', label: 'Graph workers', ...box(720, 190) },
      { id: 'store', label: 'Graph store', kind: 'store', focal: true, ...box(720, 340) },
      { id: 'cache', label: 'Friend cache', kind: 'cache', ...box(360, 190) },
      { id: 'rank', label: 'Ranking service', ...box(360, 340) },
      { id: 'recommend', label: 'Recommendations', ...box(40, 340) },
    ],
    edges: [
      { from: 'client', to: 'api', flow: true },
      { from: 'api', to: 'cache', flow: true },
      { from: 'api', to: 'events', secondary: true },
      { from: 'events', to: 'workers', secondary: true },
      { from: 'workers', to: 'store', secondary: true },
      { from: 'cache', to: 'rank', flow: true },
      { from: 'rank', to: 'recommend', flow: true },
      { from: 'store', to: 'cache', secondary: true },
    ],
  },
  {
    id: 'query_cache_basic',
    title: 'Query cache: read path',
    summary: 'A query checks the cache first and only reaches the database on a miss.',
    width: 900,
    height: 360,
    nodes: [
      { id: 'client', label: 'Client', kind: 'client', ...box(40, 40) },
      { id: 'api', label: 'Query API', ...box(360, 40) },
      { id: 'cache', label: 'Query cache', kind: 'cache', focal: true, ...box(360, 200) },
      { id: 'db', label: 'Database', kind: 'store', ...box(680, 200) },
    ],
    edges: [
      { from: 'client', to: 'api', flow: true },
      { from: 'api', to: 'cache', flow: true },
      { from: 'cache', to: 'db', secondary: true },
    ],
  },
  {
    id: 'query_cache',
    title: 'Query cache at scale',
    summary: 'Writes invalidate keys while reads check a layered cache before the database.',
    width: 1080,
    height: 500,
    nodes: [
      { id: 'client', label: 'Client', kind: 'client', ...box(40, 40) },
      { id: 'web', label: 'Web server', ...box(360, 40) },
      { id: 'write', label: 'Write API', ...box(720, 40) },
      { id: 'local', label: 'Local cache', kind: 'cache', ...box(360, 200) },
      { id: 'redis', label: 'Redis cache', kind: 'cache', focal: true, ...box(720, 200) },
      { id: 'db', label: 'Database', kind: 'store', ...box(720, 360) },
      { id: 'invalidate', label: 'Invalidation queue', kind: 'queue', ...box(360, 360) },
    ],
    edges: [
      { from: 'client', to: 'web', flow: true },
      { from: 'web', to: 'write', secondary: true },
      { from: 'web', to: 'local', flow: true },
      { from: 'local', to: 'redis', flow: true },
      { from: 'redis', to: 'db', secondary: true },
      { from: 'write', to: 'invalidate', secondary: true },
      { from: 'invalidate', to: 'local', secondary: true },
    ],
  },
  {
    id: 'sales_rank_basic',
    title: 'Sales rank: core pipeline',
    summary: 'Sales events update a counter that is periodically sorted into a ranked view.',
    width: 900,
    height: 420,
    nodes: [
      { id: 'sale', label: 'Sale event', kind: 'client', ...box(40, 30) },
      { id: 'counter', label: 'Counter service', focal: true, ...box(360, 30) },
      { id: 'db', label: 'Product DB', kind: 'store', ...box(680, 30) },
      { id: 'worker', label: 'Ranking job', ...box(360, 180) },
      { id: 'cache', label: 'Rank cache', kind: 'cache', ...box(360, 320) },
      { id: 'user', label: 'User', kind: 'client', ...box(680, 320) },
    ],
    edges: [
      { from: 'sale', to: 'counter', flow: true },
      { from: 'counter', to: 'db', flow: true },
      { from: 'db', to: 'worker', secondary: true },
      { from: 'worker', to: 'cache', flow: true },
      { from: 'cache', to: 'user', flow: true },
    ],
  },
  {
    id: 'sales_rank',
    title: 'Sales rank at scale',
    summary: 'A stream of sales feeds sharded counters; a batch job publishes the ranking.',
    width: 1080,
    height: 580,
    nodes: [
      { id: 'events', label: 'Sales stream', kind: 'queue', ...box(40, 40) },
      { id: 'shards', label: 'Counter shards', focal: true, ...box(360, 40) },
      { id: 'leaderboard', label: 'Ranking job', ...box(720, 40) },
      { id: 'db', label: 'Product DB', kind: 'store', ...box(720, 200) },
      { id: 'queue', label: 'Update queue', kind: 'queue', ...box(360, 200) },
      { id: 'cache', label: 'Rank cache', kind: 'cache', ...box(720, 360) },
      { id: 'cdn', label: 'CDN', kind: 'external', ...box(360, 360) },
      { id: 'user', label: 'User', kind: 'client', ...box(40, 360) },
    ],
    edges: [
      { from: 'events', to: 'shards', flow: true },
      { from: 'shards', to: 'queue', flow: true },
      { from: 'queue', to: 'leaderboard', flow: true },
      { from: 'leaderboard', to: 'db', secondary: true },
      { from: 'leaderboard', to: 'cache', flow: true },
      { from: 'cache', to: 'cdn', flow: true },
      { from: 'cdn', to: 'user', flow: true },
    ],
  },
  {
    id: 'scaling_aws',
    title: 'Scaling to millions of users on AWS',
    summary: 'Static assets move to S3 and CloudFront; application servers scale behind an ELB.',
    width: 1180,
    height: 660,
    nodes: [
      { id: 'client', label: 'Client', kind: 'client', ...box(40, 40) },
      { id: 'route53', label: 'Route 53', kind: 'external', ...box(360, 40) },
      { id: 'cloudfront', label: 'CloudFront', kind: 'external', ...box(680, 40) },
      { id: 's3', label: 'S3 assets', kind: 'store', ...box(960, 40) },
      { id: 'elb', label: 'Elastic Load Balancer', focal: true, ...box(360, 190, 220) },
      { id: 'asg', label: 'Auto Scaling group', ...box(680, 190, 220) },
      { id: 'rds', label: 'RDS with read replicas', kind: 'store', ...box(680, 350, 220) },
      { id: 'elasticache', label: 'ElastiCache', kind: 'cache', ...box(360, 350) },
      { id: 'sqs', label: 'SQS workers', kind: 'queue', ...box(360, 500) },
      { id: 'analytics', label: 'Analytics', kind: 'external', ...box(960, 350) },
    ],
    edges: [
      { from: 'client', to: 'route53', flow: true },
      { from: 'route53', to: 'cloudfront', flow: true },
      { from: 'cloudfront', to: 's3', secondary: true },
      { from: 'cloudfront', to: 'elb', flow: true },
      { from: 'elb', to: 'asg', flow: true },
      { from: 'asg', to: 'elasticache', flow: true },
      { from: 'asg', to: 'rds', flow: true },
      { from: 'asg', to: 'sqs', secondary: true },
      { from: 'rds', to: 'analytics', secondary: true },
    ],
  },
];

const scalingAwsBasic: DiagramSpec = {
  id: 'scaling_aws_basic',
  title: 'Scaling to millions of users: the basic path',
  summary: 'A client reaches the web server, which stores content in SQL and the object store.',
  width: 900,
  height: 420,
  nodes: [
    { id: 'client', label: 'Client', kind: 'client', ...box(40, 30) },
    { id: 'web', label: 'Web server', ...box(360, 30) },
    { id: 'sql', label: 'SQL', kind: 'store', ...box(220, 170) },
    { id: 'object', label: 'Object store', kind: 'store', focal: true, ...box(560, 170) },
    { id: 'worker', label: 'Worker', ...box(360, 310) },
  ],
  edges: [
    { from: 'client', to: 'web', flow: true },
    { from: 'web', to: 'sql', flow: true },
    { from: 'web', to: 'object', flow: true },
    { from: 'sql', to: 'worker', secondary: true },
  ],
};

const scalingAliases: Record<string, string> = {
  scaling_aws_1: 'scaling_aws_basic',
  scaling_aws_6: 'scaling_aws',
};

/** Every solution diagram, including the basic AWS diagram resolved through image aliases. */
export const SOLUTION_DIAGRAMS = [...DIAGRAMS, scalingAwsBasic];

/** Look up a diagram by its solution image name, including the primer's image aliases. */
export function findDiagram(image: string): DiagramSpec | undefined {
  const base =
    image
      .split('/')
      .pop()
      ?.replace(/\.(png|jpg|svg)$/, '') ?? '';
  const id = scalingAliases[base] ?? base;
  return SOLUTION_DIAGRAMS.find((diagram) => diagram.id === id);
}
