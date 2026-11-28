/**
 * Reactive flashcard deck whose schedule is saved in the browser.
 */
import { loadJson, saveJson } from '$shared/storage/storage';
import { CARDS } from '../model/cards';
import {
  dueCards,
  isSchedule,
  nextDueAt,
  rateCard,
  type Rating,
  type Schedule,
} from '../model/schedule';

const STORAGE_KEY = 'review-schedule';
const IDS = CARDS.map((card) => card.id);

export class Deck {
  private schedule = $state.raw<Schedule>({});
  private time = $state(0);
  flipped = $state(false);

  constructor(private readonly clock: () => number = Date.now) {
    this.schedule = loadJson<Schedule>(STORAGE_KEY, {}, isSchedule);
    this.time = clock();
  }

  /** The card to show now, or null when nothing is due. */
  get card() {
    const [id] = dueCards(IDS, this.schedule, this.time);
    return CARDS.find((card) => card.id === id) ?? null;
  }

  /** The card's position in the deck, starting at 1. */
  get position(): number {
    return this.card ? IDS.indexOf(this.card.id) + 1 : 0;
  }

  get total(): number {
    return CARDS.length;
  }

  /** Milliseconds until the next card is due. */
  get wait(): number {
    return Math.max(0, (nextDueAt(IDS, this.schedule) ?? this.time) - this.time);
  }

  flip(): void {
    this.flipped = !this.flipped;
  }

  /** Schedules the current card and moves on. */
  rate(rating: Rating): void {
    const card = this.card;
    if (!card) return;
    this.time = this.clock();
    this.save(rateCard(this.schedule, card.id, rating, this.time));
  }

  /** Makes every card due again. */
  reset(): void {
    this.time = this.clock();
    this.save({});
  }

  /** Re-reads the clock so cards become due while the page stays open. */
  refresh(): void {
    this.time = this.clock();
  }

  private save(schedule: Schedule): void {
    this.schedule = schedule;
    this.flipped = false;
    saveJson(STORAGE_KEY, schedule);
  }
}
