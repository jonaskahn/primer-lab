/**
 * Types for the generated primer content. The app renders these as Svelte nodes, never as HTML.
 */
export type Inline =
  | { type: 'text'; text: string }
  | { type: 'link'; text: string; href: string }
  | { type: 'code'; text: string }
  | { type: 'strong'; text: string }
  | { type: 'emphasis'; text: string }
  | { type: 'image'; alt: string; src: string };

export type Node =
  | { type: 'heading'; level: number; text: string; id: string }
  | { type: 'paragraph'; content: Inline[] }
  | { type: 'quote'; content: Inline[] }
  | { type: 'list'; depth: number; items: Inline[][] }
  | { type: 'code'; language: string; text: string }
  | { type: 'table'; rows: Inline[][][] }
  | { type: 'figure'; src: string; alt: string; caption: string; source: string };

export interface Section {
  id: string;
  title: string;
  nodes: Node[];
}
