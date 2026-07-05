// libraries
import type { FC } from 'react';
import clsx from 'clsx';
// components
import { TabsContextProvider } from 'components/shared/Tabs/Context';

type TabsProps = {
  value: string;
  children: React.ReactNode;
  onChange: (value: string) => void;
  className?: string;
};

const Tabs: FC<TabsProps> = ({
  children, value, onChange, className,
}) => (
  <TabsContextProvider value={{ value, setValue: onChange }}>
    <div className={clsx('tabs', className)}>{children}</div>
  </TabsContextProvider>
);

export default Tabs;
