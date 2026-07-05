// libraries
import { type FC, useId } from 'react';
import clsx from 'clsx';
// hooks
import { useTabsContext } from 'hooks/tabs';

type TabsTriggerProps = {
  value: string;
  children: React.ReactNode;
};

const TabsTrigger: FC<TabsTriggerProps> = ({ value, children }) => {
  const tabId = useId();
  const { value: activeValue, setValue } = useTabsContext();

  const selected = value === activeValue;

  const handleClick = () => {
    setValue(value);
  };

  return (
    <button
      aria-selected={selected}
      className={clsx('tabs-trigger', { 'tabs-trigger-active': selected })}
      id={tabId}
      onClick={handleClick}
      role="tab"
    >
      {children}
    </button>
  );
};

export default TabsTrigger;
