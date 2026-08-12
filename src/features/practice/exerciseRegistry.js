import { lazy } from 'react';

/**
 * Slug -> component. Lazy so each exercise is its own chunk and the initial
 * bundle stays small; the practice section is the heaviest part of the app.
 */
export const EXERCISE_COMPONENTS = {
  moments: lazy(() => import('./exercises/FiniteMoments.jsx')),
  energy: lazy(() => import('./exercises/EnergyAudit.jsx')),
  'two-lists': lazy(() => import('./exercises/TwoLists.jsx')),
  circle: lazy(() => import('./exercises/CircleMap.jsx')),
  pursuit: lazy(() => import('./exercises/PursuitMap.jsx')),
  razor: lazy(() => import('./exercises/LifeRazor.jsx')),
  enough: lazy(() => import('./exercises/EnoughLife.jsx')),
  reflection: lazy(() => import('./exercises/DailyReflection.jsx')),
};
