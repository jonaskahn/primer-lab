/**
 * Reactive wrapper that connects the simulation model to the screen.
 */
import { prefersReducedMotion } from '$shared/motion/motion';
import { LoadBalancerSimulation, type Snapshot } from '../model/loadBalancer';
import type { AlgorithmId } from '../model/strategies';

const MAX_STEP_SECONDS = 0.1;
const FAILABLE_SERVER = 1;

export class SimulatorController {
  algorithm = $state<AlgorithmId>('round-robin');
  rate = $state(4);
  running = $state(!prefersReducedMotion());
  down = $state.raw<number[]>([]);

  private readonly simulation: LoadBalancerSimulation;
  snapshot: Snapshot;

  constructor(simulation = new LoadBalancerSimulation()) {
    this.simulation = simulation;
    this.snapshot = $state.raw(simulation.snapshot());
  }

  /**
   * Advances the model by `seconds` while traffic is running. One call advances at most
   * 0.1 seconds, so a background tab does not jump ahead.
   */
  tick(seconds: number): void {
    if (!this.running) return;
    this.simulation.step(Math.min(seconds, MAX_STEP_SECONDS), {
      algorithm: this.algorithm,
      rate: this.rate,
    });
    this.snapshot = this.simulation.snapshot();
  }

  /** Switches server B off or back on. */
  toggleServerB(): void {
    const isDown = !this.down.includes(FAILABLE_SERVER);
    this.simulation.setDown(FAILABLE_SERVER, isDown);
    this.down = isDown ? [FAILABLE_SERVER] : [];
    this.snapshot = this.simulation.snapshot();
  }

  /** Drives the model from animation frames. Returns a cleanup function. */
  start(): () => void {
    let previous = performance.now();
    let frame = 0;
    const advance = (now: number) => {
      this.tick(Math.max(0, now - previous) / 1000);
      previous = now;
      frame = requestAnimationFrame(advance);
    };
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }
}
