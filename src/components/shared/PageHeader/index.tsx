// libraries
import type { FC } from 'react';
import clsx from 'clsx';

type PageHeaderProps = {
  title: string;
  text: string;
  size?: 'md' | 'lg';
  className?: string;
};

const PageHeader:FC<PageHeaderProps> = ({
  title, text, className, size = 'md',
}) => (
  <div className={clsx('page-header', size && `page-header-${size}`, className)}>
    <h1 className="page-header-title">{title}</h1>
    <p className="page-header-text">{text}</p>
  </div>
);

export default PageHeader;
