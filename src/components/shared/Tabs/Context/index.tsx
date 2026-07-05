// libraries
import { createContext } from 'react';

type TabsContextValue = {
  value: string;
  setValue: (value: string) => void;
};

export const TabsContext = createContext<TabsContextValue>(null);

export const TabsContextProvider = TabsContext.Provider;
