import { createContext } from 'react';

/** Kept in its own module so the provider file only exports a component (fast refresh). */
export const StoreContext = createContext(null);
