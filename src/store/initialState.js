export const SCHEMA_VERSION = 1;

export const INITIAL_STATE = {
  version: SCHEMA_VERSION,
  answers: {},
  history: [],
  seasons: {},
  razor: { text: '', controllable: false, ripple: false, identity: false },
  goals: [],
  chosen: [],
  energy: [],
  circle: [],
  pursuit: [],
  enough: {},
  reflections: [],
  moments: [],
  ritualNotes: {},
};

/** Merge persisted state over defaults so new fields never break an old save. */
export function hydrate(saved) {
  if (!saved || typeof saved !== 'object') return INITIAL_STATE;
  return { ...INITIAL_STATE, ...saved, version: SCHEMA_VERSION };
}
