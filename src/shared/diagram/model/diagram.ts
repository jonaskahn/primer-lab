/**
 * Diagram specs with an editorial budget: at most nine nodes, twelve edges and two focal points.
 * Coordinates sit on a four pixel grid. Connectors are orthogonal elbows with a rounded corner.
 */
import type { DiagramSpec } from '../diagram';

export type { DiagramEdge, DiagramNode, DiagramSpec } from '../diagram';
export const LIMITS = { nodes: 9, edges: 12, focal: 2 };

/** Original lesson diagrams plus every new spec module, in one renderable catalogue. */
export const DIAGRAMS: DiagramSpec[] = [
  approachSteps,
  cacheWrites,
  callRouting,
  cdnEdge,
  chatRooms,
  consistencyLevels,
  deckStructure,
  federation,
  hashTable,
  latencyThroughput,
  lruCache,
  masterMaster,
  microservicesCall,
  parkingLot,
  perfVsScale,
  powersBars,
  protocolLayers,
  reverseProxy,
  tlsTermination,
];

import { approachSteps } from './specs/approach-steps';
import { cacheWrites } from './specs/cache-writes';
import { callRouting } from './specs/call-routing';
import { cdnEdge } from './specs/cdn-edge';
import { chatRooms } from './specs/chat-rooms';
import { consistencyLevels } from './specs/consistency-levels';
import { deckStructure } from './specs/deck-structure';
import { federation } from './specs/federation';
import { hashTable } from './specs/hash-table';
import { latencyThroughput } from './specs/latency-throughput';
import { lruCache } from './specs/lru-cache';
import { masterMaster } from './specs/master-master';
import { microservicesCall } from './specs/microservices-call';
import { parkingLot } from './specs/parking-lot';
import { perfVsScale } from './specs/perf-vs-scale';
import { powersBars } from './specs/powers-bars';
import { protocolLayers } from './specs/protocol-layers';
import { reverseProxy } from './specs/reverse-proxy';
import { tlsTermination } from './specs/tls-termination';

/** Finds an aggregated diagram by id. */
export function findDiagram(id: string): DiagramSpec | undefined {
  return DIAGRAMS.find((spec) => spec.id === id);
}
