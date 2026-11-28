/**
 * Reactive progress that saves to the browser and follows changes in other tabs.
 */
import { loadJson, saveJson } from '$shared/storage/storage';
import {
  completeLesson,
  emptyProgress,
  isProgress,
  setDepth,
  visitLesson,
  type Depth,
  type PathProgress,
} from './progress';

const STORAGE_KEY = 'path';

export class Progress {
  state = $state.raw<PathProgress>(emptyProgress(0));

  constructor(private readonly clock: () => number = Date.now) {
    this.state = loadJson<PathProgress>(STORAGE_KEY, emptyProgress(clock()), isProgress);
  }

  /** Starts listening for changes in other tabs. Returns a cleanup function. */
  start(): () => void {
    const sync = (event: StorageEvent) => {
      if (event.key !== `primer-lab:${STORAGE_KEY}`) return;
      this.state = loadJson<PathProgress>(STORAGE_KEY, emptyProgress(this.clock()), isProgress);
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }

  complete(id: string): void {
    this.save(completeLesson(this.state, id, this.clock()));
  }

  visit(id: string): void {
    const next = visitLesson(this.state, id, this.clock());
    if (next.lastLessonId === id && next.updatedAt !== this.state.updatedAt) this.save(next);
  }

  setDepth(depth: Depth): void {
    this.save(setDepth(this.state, depth, this.clock()));
  }

  reset(): void {
    this.save(emptyProgress(this.clock()));
  }

  private save(next: PathProgress): void {
    this.state = next;
    saveJson(STORAGE_KEY, next);
  }
}

export const progress = new Progress();
