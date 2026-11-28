/**
 * Lesson text, adapted from the load balancer section of the primer.
 */
import type { AlgorithmId } from './strategies';

export const ALGORITHMS: { value: AlgorithmId; label: string }[] = [
  { value: 'round-robin', label: 'Round robin' },
  { value: 'least-loaded', label: 'Least loaded' },
  { value: 'random', label: 'Random' },
];

export type NoteId = 'purpose' | 'layers' | 'risks';

export const NOTES: { value: NoteId; label: string; points: string[] }[] = [
  {
    value: 'purpose',
    label: 'Purpose',
    points: [
      'It sends each request to a server and returns the answer to the client.',
      'It stops requests from reaching unhealthy servers.',
      'It helps you add servers and remove a single point of failure.',
    ],
  },
  {
    value: 'layers',
    label: 'Layers',
    points: [
      'Layer 4 reads IP addresses and ports, and leaves packet content alone.',
      'Layer 7 reads headers, messages and cookies.',
      'Layer 4 needs less computing power and is less flexible.',
    ],
  },
  {
    value: 'risks',
    label: 'Risks',
    points: [
      'A weak or badly set up balancer becomes the bottleneck.',
      'A single balancer is a single point of failure, and a second one adds complexity.',
      'Cloned servers should keep no sessions. Store them in a database or cache.',
    ],
  },
];

export const QUIZ = {
  title: 'Routing by message content',
  question:
    'Video requests must go to video servers. Which balancer can read the message and decide?',
  prompt: 'Choose one layer.',
  options: [
    {
      value: 4,
      label: 'Layer 4',
      feedback: 'Try again. Layer 4 sees only addresses and ports.',
    },
    {
      value: 7,
      label: 'Layer 7',
      feedback: 'Correct. Layer 7 reads application data, so it can route by content.',
    },
  ],
};
