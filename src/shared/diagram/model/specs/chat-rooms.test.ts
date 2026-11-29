import { describe, expect, it } from 'vitest';
import { findLesson } from '$shared/content/path/content';
import {
  checkAnchors,
  checkBudget,
  checkGeometry,
  checkGrid,
  checkLabels,
  verifyDiagram,
} from '../checks';
import { verifySpec } from '../../geometry';
import { chatRooms } from './chat-rooms';

describe('chat-rooms', () => {
  it('passes every diagram rule', () => {
    expect(checkBudget(chatRooms)).toEqual([]);
    expect(checkGrid(chatRooms)).toEqual([]);
    expect(checkGeometry(chatRooms)).toEqual([]);
    expect(checkAnchors(chatRooms)).toEqual([]);
    expect(checkLabels(chatRooms)).toEqual([]);
    expect(verifyDiagram(chatRooms)).toEqual([]);
    expect(verifySpec(chatRooms)).toEqual([]);
  });

  it('has unique node ids and labels and resolves every edge endpoint', () => {
    const ids = chatRooms.nodes.map((node) => node.id);
    const labels = chatRooms.nodes.map((node) => node.label);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(labels).size).toBe(labels.length);
    for (const edge of chatRooms.edges) {
      expect(ids, `${edge.from} -> ${edge.to}`).toContain(edge.from);
      expect(ids, `${edge.from} -> ${edge.to}`).toContain(edge.to);
    }
  });

  it('binds to the online chat lesson', () => {
    expect(findLesson('online_chat')?.kind).toBe('ood');
    expect(chatRooms.on).toContain('ood:online_chat');
  });
});
