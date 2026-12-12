import { createContext, useContext } from 'react';

export const AppContext = createContext(null);

/**
 * Access ElderCareConnect global state and domain actions.
 */
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
