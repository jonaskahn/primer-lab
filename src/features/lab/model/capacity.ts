/**
 * The toy capacity model of the Pastebin exercise. The limits are invented for teaching and
 * are not real server capacities.
 */
export const BASE_READS = 40;
export const BASE_WRITES = 4;

const WEB_SERVER_CAPACITY = 1000;
const WEB_SERVERS_WITH_BALANCER = 3;
const DATABASE_CAPACITY = 600;
const READ_REPLICAS = 3;
const CDN_PASS_THROUGH = 0.5;
const CACHE_MISS_RATE = 0.2;

export type PartId = 'cdn' | 'lb' | 'cache' | 'replicas';
export type Parts = Record<PartId, boolean>;

export interface Evaluation {
  reads: number;
  writes: number;
  webServers: number;
  /** Percent of capacity. */
  webLoad: number;
  /** Percent of capacity. */
  databaseLoad: number;
}

export const START_PARTS: Readonly<Parts> = {
  cdn: false,
  lb: true,
  cache: false,
  replicas: false,
};

/** Works out the load on each limited part at a multiple of average traffic. */
export function evaluate(multiplier: number, parts: Parts): Evaluation {
  const reads = BASE_READS * multiplier;
  const writes = BASE_WRITES * multiplier;
  const originReads = parts.cdn ? reads * CDN_PASS_THROUGH : reads;
  const webServers = parts.lb ? WEB_SERVERS_WITH_BALANCER : 1;
  const databaseReads = parts.cache ? originReads * CACHE_MISS_RATE : originReads;
  const readsPerNode = databaseReads / (parts.replicas ? READ_REPLICAS : 1);
  return {
    reads,
    writes,
    webServers,
    webLoad: Math.round(((originReads + writes) / (webServers * WEB_SERVER_CAPACITY)) * 100),
    databaseLoad: Math.round(((readsPerNode + writes) / DATABASE_CAPACITY) * 100),
  };
}

/** The next part worth adding, or null when nothing more would help. */
export function suggestPart(evaluation: Evaluation, parts: Parts): PartId | null {
  const firstMissing = (order: PartId[]) => order.find((part) => !parts[part]) ?? null;
  const forDatabase =
    evaluation.databaseLoad > 100 ? firstMissing(['cache', 'replicas', 'cdn']) : null;
  if (forDatabase) return forDatabase;
  return evaluation.webLoad > 100 ? firstMissing(['lb', 'cdn']) : null;
}

/** One sentence that says which parts are over their limit. */
export function verdict(evaluation: Evaluation): string {
  const over = [
    evaluation.webLoad > 100 ? 'web servers' : null,
    evaluation.databaseLoad > 100 ? 'SQL primary' : null,
  ].filter(Boolean);
  return over.length ? `Over the limit: ${over.join(' and ')}.` : 'Every part is within its limit.';
}
