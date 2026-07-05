// libraries
import clsx from 'clsx';

type SidebarLayoutProps = {
  children: React.ReactNode;
  className?: string;
};

const SidebarLayout: React.FC<SidebarLayoutProps> = ({ children, className }) => (
  <div className={clsx('layout-sidebar', className)}>
    {children}
  </div>
);

export default SidebarLayout;
