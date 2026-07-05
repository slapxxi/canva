// libraries
import type { FC } from 'react';

type StepsListItemProps = {
  children: React.ReactNode;
};

export const StepsListItem:FC<StepsListItemProps> = ({ children }) => (
  <div>
    {children}
  </div>
);
