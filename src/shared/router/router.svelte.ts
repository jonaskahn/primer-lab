/**
 * Reactive current route and hash query, kept in step with the address bar.
 */
import { parseHash, type RouteId } from './route';

class Router {
  current = $state<RouteId>('map');
  currentHash = $state('');
  query = $state.raw(new URLSearchParams());
  /** Increments on every hash change, including query-only changes on the same page. */
  version = $state(0);

  /** Reads the current hash and follows later changes. Returns a cleanup function. */
  start(): () => void {
    const sync = () => {
      this.currentHash = window.location.hash;
      this.current = parseHash(window.location.hash);
      const question = window.location.hash.split('?')[1] ?? '';
      this.query = new URLSearchParams(question);
      this.version += 1;
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }
}

export const router = new Router();
