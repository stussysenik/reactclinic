export type ConceptStatus = 'gap' | 'learning' | 'verified' | 'unseen';

export interface Concept {
  id: string;
  name: string;
  area: string;
  status: ConceptStatus;
  score: number | null;
  updated: string;
  blurb: string;
}

export interface DiagQuestion {
  id: string;
  prompt: string;
  hint: string;
  options: { id: string; label: string; detail: string; weight: string }[];
}

export interface Challenge {
  id: string;
  prompt: string;
  code: string;
  options: { id: string; label: string }[];
  answer: string;
  why: string;
}

export const concepts: Concept[] = [
  { id: 'jsx', name: 'JSX', area: 'Foundations', status: 'verified', score: 100, updated: 'Oct 9', blurb: 'Expressions, nesting, fragments.' },
  { id: 'components', name: 'Components', area: 'Foundations', status: 'verified', score: 100, updated: 'Oct 9', blurb: 'Function components, composition.' },
  { id: 'props', name: 'Props', area: 'Foundations', status: 'verified', score: 80, updated: 'Oct 8', blurb: 'One-way data flow, drilling.' },
  { id: 'state', name: 'State', area: 'Core', status: 'gap', score: 35, updated: 'Today', blurb: 'Immutability, new references.' },
  { id: 'rendering', name: 'Rendering', area: 'Core', status: 'learning', score: 60, updated: 'Today', blurb: 'When and why re-render happens.' },
  { id: 'events', name: 'Event handling', area: 'Core', status: 'verified', score: 90, updated: 'Oct 7', blurb: 'Handlers, synthetic events.' },
  { id: 'effects', name: 'Effects', area: 'Core', status: 'gap', score: 40, updated: 'Today', blurb: 'Timing, cleanup, StrictMode double-run.' },
  { id: 'deps', name: 'Dependency arrays', area: 'Core', status: 'learning', score: 55, updated: 'Oct 10', blurb: 'Exhaustive deps, stale closures.' },
  { id: 'context', name: 'Context', area: 'Intermediate', status: 'unseen', score: null, updated: '—', blurb: 'Provider scope, re-render cost.' },
  { id: 'refs', name: 'Refs', area: 'Intermediate', status: 'unseen', score: null, updated: '—', blurb: 'DOM access, mutable boxes.' },
  { id: 'perf', name: 'Performance', area: 'Intermediate', status: 'unseen', score: null, updated: '—', blurb: 'memo, useMemo, useCallback.' },
  { id: 'testing', name: 'Testing', area: 'Intermediate', status: 'unseen', score: null, updated: '—', blurb: 'Render, fireEvent, assertions.' },
];

export const diagQuestions: DiagQuestion[] = [
  {
    id: 'q1',
    prompt: 'Where does the state update happen?',
    hint: 'Q1 of 3 · narrows timing vs. reference issues',
    options: [
      { id: 'q1a', label: 'Event handler (onClick, onSubmit)', detail: 'Direct user action', weight: 'state' },
      { id: 'q1b', label: 'Inside useEffect', detail: 'After render', weight: 'effects' },
      { id: 'q1c', label: 'During render body', detail: 'Top level of component', weight: 'rendering' },
    ],
  },
  {
    id: 'q2',
    prompt: 'How are you updating the object / array?',
    hint: 'Q2 of 3 · checks for mutation',
    options: [
      { id: 'q2a', label: 'Mutating then calling setState', detail: 'items.push(x); setItems(items)', weight: 'state' },
      { id: 'q2b', label: 'Spreading into a new value', detail: 'setItems([...items, x])', weight: 'ok' },
      { id: 'q2c', label: 'Not sure', detail: 'Paste the line', weight: 'rendering' },
    ],
  },
  {
    id: 'q3',
    prompt: 'Does the effect list all values it reads?',
    hint: 'Q3 of 3 · checks dependency array',
    options: [
      { id: 'q3a', label: 'No / empty array with reads inside', detail: 'Likely stale closure', weight: 'deps' },
      { id: 'q3b', label: 'Yes, all values listed', detail: 'Deps look complete', weight: 'ok' },
      { id: 'q3c', label: 'No effect involved', detail: 'Skip dep check', weight: 'state' },
    ],
  },
];

export const explanationModes = ['Analogy', 'Steps', 'Formal', 'Visual', 'Diff'] as const;
export type ExplanationMode = (typeof explanationModes)[number];

export const explanations: Record<ExplanationMode, { title: string; body: string[] }> = {
  Analogy: {
    title: 'State mutation — the library card analogy',
    body: [
      'React tracks state by reference, not by contents — like a librarian who only notices when you hand in a different card.',
      'Pushing into the same array hands back the same card. React compares old === new, sees no change, skips the re-render.',
      'Spreading into a new array hands in a new card. React sees a new reference and re-renders.',
    ],
  },
  Steps: {
    title: 'Fix in 4 steps',
    body: [
      '1. Find the mutation: items.push(newItem) changes the array in place.',
      '2. Replace with a copy: setItems([...items, newItem]).',
      '3. Same rule for objects: setUser({ ...user, name }).',
      '4. For nested updates, copy each level you touch.',
    ],
  },
  Formal: {
    title: 'Reference equality and bail-out',
    body: [
      'State updates are compared with Object.is. Identical references bail out of rendering.',
      'Mutation preserves identity, so the update is discarded even though contents changed.',
      'Treat state as immutable: always produce a new reference for changed data. Source: react.dev/learn/updating-objects-in-state.',
    ],
  },
  Visual: {
    title: 'Render decision flow',
    body: [
      'setItems called → oldRef === newRef? → YES → skip render (your bug).',
      'setItems called → oldRef === newRef? → NO → schedule render → commit.',
      'Rule of thumb: if the arrow points to the same box, nothing happens.',
    ],
  },
  Diff: {
    title: 'Wrong vs. right',
    body: [
      'Wrong: items.push(x); setItems(items) — same reference, no render.',
      'Right: setItems([...items, x]) — new reference, renders.',
      'Same for sort/reverse: copy first ([...items].sort()).',
    ],
  },
};

export const wrongCode = `function Cart() {
  const [items, setItems] = useState(['apples']);

  function add(item) {
    items.push(item);   // mutates in place
    setItems(items);    // same reference -> no re-render
  }
}`;

export const rightCode = `function Cart() {
  const [items, setItems] = useState(['apples']);

  function add(item) {
    setItems([...items, item]);  // new array -> re-renders
  }
}`;

export const challenge: Challenge = {
  id: 'c1',
  prompt: 'Which version re-renders correctly when adding an item?',
  code: `A:  list.push(x); setList(list);
B:  setList([...list, x]);`,
  options: [
    { id: 'a', label: 'A — push then set' },
    { id: 'b', label: 'B — spread into new array' },
  ],
  answer: 'b',
  why: 'B creates a new reference. A mutates the same array, so Object.is(old, next) is true and React skips the render.',
};

export interface ErrorEntry {
  id: string;
  title: string;
  message: string;
  gap: string;
  fix: string;
  count: number;
}

export const errorLibrary: ErrorEntry[] = [
  {
    id: 'e1',
    title: 'Hydration mismatch',
    message: "Hydration failed because the server rendered HTML didn't match the client.",
    gap: 'Rendering: server vs. client output differs (Date.now, Math.random, window).',
    fix: 'Move non-deterministic values into useEffect; render a stable placeholder first.',
    count: 41,
  },
  {
    id: 'e2',
    title: 'Cannot read properties of undefined',
    message: "TypeError: Cannot read properties of undefined (reading 'map')",
    gap: 'State: rendering before async data arrives; initial state shape wrong.',
    fix: 'Initialise as [] and guard: {items?.map(...)} or early return while loading.',
    count: 63,
  },
  {
    id: 'e3',
    title: 'Unhandled promise rejection in effect',
    message: 'Uncaught (in promise) Error: fetch failed inside useEffect',
    gap: 'Effects: missing cleanup + no error path; race on unmount.',
    fix: 'Use AbortController in cleanup; track mounted/error state explicitly.',
    count: 28,
  },
];

export interface HistoryItem {
  id: string;
  symptom: string;
  diagnosis: string;
  mode: string;
  result: 'passed' | 'retry';
  when: string;
}

export const history: HistoryItem[] = [
  { id: 'h1', symptom: 'List does not update after push', diagnosis: 'State mutation', mode: 'Diff', result: 'passed', when: 'Today, 09:12' },
  { id: 'h2', symptom: 'useEffect runs twice in dev', diagnosis: 'StrictMode double-invoke', mode: 'Formal', result: 'passed', when: 'Yesterday' },
  { id: 'h3', symptom: 'Stale count inside setInterval', diagnosis: 'Missing dep / stale closure', mode: 'Steps', result: 'retry', when: 'Oct 10' },
];

export const reviewQueue = [
  { id: 'r1', concept: 'Dependency arrays', due: 'Today', items: 2, level: 'Core' },
  { id: 'r2', concept: 'Effects cleanup', due: 'Tomorrow', items: 3, level: 'Core' },
  { id: 'r3', concept: 'Rendering bail-out', due: 'Oct 16', items: 1, level: 'Core' },
];
