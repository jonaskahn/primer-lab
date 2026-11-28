/**
 * A small teaching model of a load balancer in front of three servers. It has no timers and
 * no DOM: callers advance it with `step`. Speeds and limits are simplified on purpose.
 */
import { STRATEGIES, type AlgorithmId } from './strategies';

export const SERVER_NAMES = ['A', 'B', 'C'] as const;
/** Seconds of work per request. Server C is three times slower. */
export const SERVICE_SECONDS = [0.8, 0.8, 2.4] as const;
export const CONCURRENCY = 2;
export const QUEUE_LIMIT = 12;
/** Seconds for a request to travel from a client to a server. */
export const TRAVEL_SECONDS = 1.4;
export const CLIENT_COUNT = 3;

const BUSY_AT = 3;
const OVERLOADED_AT = 6;

export type ServerStatus = 'Healthy' | 'Busy' | 'Overloaded' | 'Down';

export interface Request {
  id: number;
  client: number;
  /** 0 at the client, 0.5 at the balancer, 1 at the server. */
  progress: number;
  server: number | null;
}

export interface ServerState {
  name: string;
  /** Share of the queue in use, from 0 to 1. */
  load: number;
  status: ServerStatus;
}

export interface Snapshot {
  requests: Request[];
  servers: ServerState[];
  served: number;
  rejected: number;
}

export interface StepSettings {
  algorithm: AlgorithmId;
  /** New requests per second. */
  rate: number;
}

export class LoadBalancerSimulation {
  private requests: Request[] = [];
  private readonly queues: number[][] = SERVER_NAMES.map(() => []);
  private readonly down = new Set<number>();
  private arrivals = 0;
  private created = 0;
  private turns = 0;
  private served = 0;
  private rejected = 0;

  constructor(private readonly random: () => number = Math.random) {}

  /** Advances the model by `seconds`. */
  step(seconds: number, settings: StepSettings): void {
    this.spawn(seconds * settings.rate);
    this.move(seconds, settings.algorithm);
    this.work(seconds);
  }

  /** Takes a server out of service, losing its queued requests, or brings it back. */
  setDown(server: number, isDown: boolean): void {
    if (!isDown) {
      this.down.delete(server);
      return;
    }
    if (this.down.size >= SERVER_NAMES.length - 1) return;
    this.down.add(server);
    this.rejected += this.queues[server]?.length ?? 0;
    this.queues[server]?.splice(0);
  }

  /** An immutable view of the current state. */
  snapshot(): Snapshot {
    return {
      requests: this.requests.map((request) => ({ ...request })),
      servers: SERVER_NAMES.map((name, index) => this.describe(name, index)),
      served: this.served,
      rejected: this.rejected,
    };
  }

  private describe(name: string, index: number): ServerState {
    const queued = this.queues[index]?.length ?? 0;
    return {
      name,
      load: Math.min(1, queued / QUEUE_LIMIT),
      status: this.statusOf(index, queued),
    };
  }

  private statusOf(index: number, queued: number): ServerStatus {
    if (this.down.has(index)) return 'Down';
    if (queued >= OVERLOADED_AT) return 'Overloaded';
    return queued >= BUSY_AT ? 'Busy' : 'Healthy';
  }

  private spawn(amount: number): void {
    this.arrivals += amount;
    while (this.arrivals >= 1) {
      this.arrivals -= 1;
      this.requests.push({
        id: this.created,
        client: this.created % CLIENT_COUNT,
        progress: 0,
        server: null,
      });
      this.created += 1;
    }
  }

  private move(seconds: number, algorithm: AlgorithmId): void {
    this.requests = this.requests.filter((request) => {
      request.progress += seconds / TRAVEL_SECONDS;
      const needsServer = request.server === null || this.down.has(request.server);
      if (request.progress >= 0.5 && needsServer) request.server = this.choose(algorithm);
      if (request.progress < 1 || request.server === null) return true;
      this.arrive(request.server);
      return false;
    });
  }

  private choose(algorithm: AlgorithmId): number {
    return STRATEGIES[algorithm]({
      candidates: SERVER_NAMES.map((_, index) => index).filter((index) => !this.down.has(index)),
      loadOf: (server) =>
        (this.queues[server]?.length ?? 0) +
        this.requests.filter((request) => request.server === server).length,
      turn: () => this.turns++,
      random: this.random,
    });
  }

  private arrive(server: number): void {
    const queue = this.queues[server];
    if (!queue || queue.length >= QUEUE_LIMIT) {
      this.rejected += 1;
      return;
    }
    queue.push(SERVICE_SECONDS[server] ?? SERVICE_SECONDS[0]);
  }

  private work(seconds: number): void {
    for (const queue of this.queues) {
      const remaining = queue.map((left, index) => (index < CONCURRENCY ? left - seconds : left));
      const unfinished = remaining.filter((left) => left > 0);
      this.served += remaining.length - unfinished.length;
      queue.splice(0, queue.length, ...unfinished);
    }
  }
}
