import { INITIAL_STATE, hydrate } from './initialState.js';
import { today } from '@/lib/date.js';

export const MAX_CHOSEN = 5;

export function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return hydrate(action.payload);

    case 'SET_ANSWER':
      return { ...state, answers: { ...state.answers, [action.id]: action.value } };

    case 'RECORD_RESULT': {
      const date = today();
      const rest = state.history.filter((entry) => entry.date !== date);
      return {
        ...state,
        history: [...rest, { date, total: action.total, channels: action.channels }].sort((a, b) =>
          a.date < b.date ? -1 : 1
        ),
      };
    }

    case 'SET_SEASON':
      return { ...state, seasons: { ...state.seasons, [action.id]: action.season } };

    case 'PATCH_RAZOR':
      return { ...state, razor: { ...state.razor, ...action.patch } };

    case 'ADD_ITEM':
      return { ...state, [action.key]: [...state[action.key], action.item] };

    case 'REMOVE_ITEM':
      return { ...state, [action.key]: state[action.key].filter((i) => i.id !== action.id) };

    case 'TOGGLE_CHOSEN': {
      if (state.chosen.includes(action.id)) {
        return { ...state, chosen: state.chosen.filter((i) => i !== action.id) };
      }
      if (state.chosen.length >= MAX_CHOSEN) return state;
      return { ...state, chosen: [...state.chosen, action.id] };
    }

    case 'REMOVE_GOAL':
      return {
        ...state,
        goals: state.goals.filter((g) => g.id !== action.id),
        chosen: state.chosen.filter((i) => i !== action.id),
      };

    case 'SET_FIELD':
      return { ...state, [action.key]: { ...state[action.key], [action.field]: action.value } };

    case 'UPSERT_REFLECTION': {
      const date = today();
      const existing = state.reflections.find((r) => r.date === date) ?? {
        date,
        win: '',
        tension: '',
        grateful: '',
      };
      const rest = state.reflections.filter((r) => r.date !== date);
      return {
        ...state,
        reflections: [{ ...existing, [action.field]: action.value }, ...rest].sort((a, b) =>
          a.date < b.date ? 1 : -1
        ),
      };
    }

    case 'RESET_ALL':
      return INITIAL_STATE;

    default:
      return state;
  }
}
