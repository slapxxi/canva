// libraries
import type { FC } from 'react';
import clsx from 'clsx';

type TabsListProps = {
  children: React.ReactNode;
  className?: string;
};

const TabsList: FC<TabsListProps> = ({ children, className }) => (
  <div
    aria-orientation="horizontal"
    className={clsx('tabs-list', className)}
    role="tablist"
  >
    {children}
  </div>
);

export default TabsList;
