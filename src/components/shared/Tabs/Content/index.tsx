// libraries
import type { FC } from 'react';
// hooks
import { useTabsContext } from 'hooks/tabs';

type TabsContentProps = {
  value: string;
  children: React.ReactNode;
  className?: string;
};

const TabsContent: FC<TabsContentProps> = ({ value, children, className }) => {
  const { value: activeValue } = useTabsContext();

  const isActive = activeValue === value;

  if (!isActive) {
    return null;
  }

  return <div className={className} role="tabpanel" tabIndex={0}>{children}</div>;
};

export default TabsContent;
