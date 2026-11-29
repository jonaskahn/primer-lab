/**
 * Layout of the architecture board, in a flat 880 by 440 coordinate space.
 */
import type { Evaluation, Parts } from './capacity';
import { routeBetween } from '$shared/diagram/geometry';

export const BOARD = { width: 880, height: 440 };

export type NodeState = 'on' | 'off' | 'over';

export interface BoardNodeView {
  id: string;
  title: string;
  note: string;
  state: NodeState;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface BoardWire {
  path: string;
  active: boolean;
}

/** The boxes on the board for the current parts and loads. */
export function boardNodes(evaluation: Evaluation, parts: Parts): BoardNodeView[] {
  const fixed = (id: string, title: string, note: string, x: number, y: number): BoardNodeView => ({
    id,
    title,
    note,
    state: 'on',
    x,
    y,
    width: 168,
    height: 64,
  });
  const optional = (isOn: boolean, note: string) => ({
    note: isOn ? note : 'not added',
    state: (isOn ? 'on' : 'off') as NodeState,
  });
  const loaded = (percent: number) => ({
    note: percent > 100 ? `load ${percent}%, over limit` : `load ${percent}%`,
    state: (percent > 100 ? 'over' : 'on') as NodeState,
  });

  return [
    fixed('client', 'Client', 'sends requests', 90, 220),
    {
      id: 'cdn',
      title: 'DNS and CDN',
      ...optional(parts.cdn, 'takes half the reads'),
      x: 280,
      y: 80,
      width: 168,
      height: 64,
    },
    {
      id: 'lb',
      title: 'Load balancer',
      ...optional(parts.lb, 'splits traffic'),
      x: 280,
      y: 220,
      width: 168,
      height: 64,
    },
    {
      id: 'web',
      title: `Web servers: ${evaluation.webServers}`,
      ...loaded(evaluation.webLoad),
      x: 480,
      y: 220,
      width: 168,
      height: 64,
    },
    {
      id: 'cache',
      title: 'Memory cache',
      ...optional(parts.cache, 'takes 80% of reads'),
      x: 700,
      y: 60,
      width: 168,
      height: 64,
    },
    {
      id: 'db',
      title: 'SQL primary',
      ...loaded(evaluation.databaseLoad),
      x: 700,
      y: 170,
      width: 168,
      height: 64,
    },
    {
      id: 'replicas',
      title: 'Read replicas',
      ...optional(parts.replicas, 'share the reads'),
      x: 700,
      y: 280,
      width: 168,
      height: 64,
    },
    fixed('store', 'Object store', 'paste text', 700, 360),
  ];
}

/** The lines between boxes, routed from their rectangles. Inactive lines belong to absent parts. */
export function boardWires(parts: Parts, nodes: BoardNodeView[]): BoardWire[] {
  const rect = (id: string) => nodes.find((node) => node.id === id);
  const edge = (from: string, to: string, active: boolean): BoardWire => {
    const a = rect(from);
    const b = rect(to);
    return {
      path: a && b ? routeBetween(a, b).path : '',
      active,
    };
  };
  return [
    edge('client', 'lb', true),
    edge('client', 'cdn', parts.cdn),
    edge('lb', 'cache', parts.cache),
    edge('lb', 'db', true),
    edge('lb', 'replicas', parts.replicas),
    edge('lb', 'store', true),
  ];
}
