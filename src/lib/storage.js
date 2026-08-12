/**
 * Persistence adapter.
 *
 * The app talks to `storage` and never to localStorage directly, so swapping in
 * a real backend later means implementing this three-method interface once —
 * no component changes. Every method is async for that reason, even though the
 * localStorage implementation resolves synchronously.
 */

const NAMESPACE = 'five-wealths';

function isAvailable() {
  try {
    const probe = `${NAMESPACE}:probe`;
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
    return true;
  } catch {
    // Private browsing, disabled storage, or a sandboxed iframe.
    return false;
  }
}

const memory = new Map();
const available = typeof window !== 'undefined' && isAvailable();

export const storage = {
  /** True when writes will survive a reload. */
  isPersistent: available,

  async get(key) {
    const full = `${NAMESPACE}:${key}`;
    try {
      const raw = available ? window.localStorage.getItem(full) : memory.get(full);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      console.warn(`[storage] could not read "${key}"`, error);
      return null;
    }
  },

  async set(key, value) {
    const full = `${NAMESPACE}:${key}`;
    const raw = JSON.stringify(value);
    try {
      if (available) window.localStorage.setItem(full, raw);
      else memory.set(full, raw);
      return true;
    } catch (error) {
      console.warn(`[storage] could not write "${key}"`, error);
      return false;
    }
  },

  async remove(key) {
    const full = `${NAMESPACE}:${key}`;
    try {
      if (available) window.localStorage.removeItem(full);
      else memory.delete(full);
      return true;
    } catch {
      return false;
    }
  },
};
