import { describe, expect, it } from 'vitest';
import { toStage } from '$shared/three/isometric';
import { LESSON_STAGE, lessonBlocks, lessonWires, packetPosition } from './geometry';
import { LoadBalancerSimulation, QUEUE_LIMIT, type StepSettings } from './loadBalancer';
import { STRATEGIES, type AlgorithmId } from './strategies';

const STEP = 0.05;

function run(simulation: LoadBalancerSimulation, seconds: number, settings: StepSettings) {
  for (let elapsed = 0; elapsed < seconds; elapsed += STEP) simulation.step(STEP, settings);
  return simulation.snapshot();
}

describe('routing strategies', () => {
  const context = {
    candidates: [0, 2],
    loadOf: (server: number) => (server === 0 ? 5 : 1),
    turn: () => 3,
    random: () => 0,
  };

  it('only ever picks a server that is up', () => {
    expect(STRATEGIES['round-robin'](context)).toBe(2);
    expect(STRATEGIES['least-loaded'](context)).toBe(2);
    expect(STRATEGIES.random(context)).toBe(0);
  });
});

describe('LoadBalancerSimulation', () => {
  const settings = (algorithm: AlgorithmId): StepSettings => ({ algorithm, rate: 4 });

  it('overloads the slow server under round robin', () => {
    const result = run(new LoadBalancerSimulation(), 60, settings('round-robin'));
    expect(result.rejected).toBeGreaterThan(0);
    expect(result.servers[2]?.status).toBe('Overloaded');
    expect(result.servers[0]?.status).toBe('Healthy');
  });

  it('protects the slow server with least loaded', () => {
    const result = run(new LoadBalancerSimulation(), 60, settings('least-loaded'));
    expect(result.rejected).toBe(0);
    expect(result.served).toBeGreaterThan(200);
  });

  it('sends nothing to a server that is down', () => {
    const simulation = new LoadBalancerSimulation();
    simulation.setDown(1, true);
    const result = run(simulation, 10, settings('round-robin'));
    expect(result.servers[1]).toMatchObject({ status: 'Down', load: 0 });
    expect(result.requests.every((request) => request.server !== 1)).toBe(true);
  });

  it('counts queued work as rejected when its server fails', () => {
    const simulation = new LoadBalancerSimulation();
    const before = run(simulation, 20, settings('round-robin'));
    const queued = Math.round((before.servers[2]?.load ?? 0) * QUEUE_LIMIT);
    simulation.setDown(2, true);
    expect(simulation.snapshot().rejected).toBe(before.rejected + queued);
  });

  it('recovers a server and never takes the last one down', () => {
    const simulation = new LoadBalancerSimulation();
    simulation.setDown(0, true);
    simulation.setDown(1, true);
    simulation.setDown(2, true);
    expect(simulation.snapshot().servers[2]?.status).not.toBe('Down');
    simulation.setDown(0, false);
    expect(simulation.snapshot().servers[0]?.status).toBe('Healthy');
  });

  it('uses the random source it is given', () => {
    const result = run(new LoadBalancerSimulation(() => 0), 10, settings('random'));
    expect(result.requests.every((request) => request.server !== 1)).toBe(true);
    expect(result.servers[2]?.load).toBe(0);
  });
});

describe('lesson geometry', () => {
  it('marks failed servers', () => {
    const down = lessonBlocks([1]).filter((block) => block.tone === 'down');
    expect(down.map((block) => block.id)).toEqual(['server-B']);
  });

  it('moves a request from its client through the balancer to its server', () => {
    const [firstWire, , , firstServerWire] = lessonWires();
    const request = { id: 0, client: 0, progress: 0, server: null };
    const expectAt = (actual: number[], expected: number[] | undefined) =>
      actual.forEach((value, axis) => expect(value).toBeCloseTo(expected?.[axis] ?? NaN));

    expectAt(packetPosition(request), firstWire?.[0]);
    expectAt(packetPosition({ ...request, progress: 0.5 }), firstWire?.[1]);
    expectAt(packetPosition({ ...request, progress: 1, server: 0 }), firstServerWire?.[1]);
  });

  it('keeps wires inside the stage', () => {
    for (const point of lessonWires().flat()) {
      const at = toStage(LESSON_STAGE, point);
      expect(at.x).toBeGreaterThan(0);
      expect(at.x).toBeLessThan(LESSON_STAGE.width);
    }
  });
});
