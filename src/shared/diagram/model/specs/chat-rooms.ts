/** Users exchange messages through private chats or group chat rooms. */
import type { DiagramSpec } from '../diagram';

export const chatRooms: DiagramSpec = {
  id: 'chat-rooms',
  title: 'Send a room message',
  description: 'A user sends a message to a chat room, which records it for its members.',
  width: 880,
  height: 300,
  on: ['ood:online_chat'],
  nodes: [
    { id: 'user', label: 'User', x: 40, y: 128, width: 160, height: 64 },
    {
      id: 'chat',
      label: 'Chat room',
      x: 288,
      y: 128,
      width: 200,
      height: 64,
      focal: true,
    },
    { id: 'message', label: 'Message', x: 640, y: 128, width: 200, height: 64 },
  ],
  edges: [
    { from: 'user', to: 'chat', label: 'Send', labelDx: -40, labelDy: -28 },
    { from: 'chat', to: 'message', label: 'Record', labelDx: -40, labelDy: -28 },
  ],
};
