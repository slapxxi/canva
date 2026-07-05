// libraries
import { useContext } from 'react';
// components
import { TabsContext } from 'components/shared/Tabs/Context';

export function useTabsContext() {
  const context = useContext(TabsContext);

  return context;
}
