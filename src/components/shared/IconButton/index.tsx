// libraries
import { cloneElement, type FC } from 'react';
import clsx from 'clsx';
// components
import Button from 'components/shared/Button';
// types
import type { ButtonProps } from 'components/shared/Button/types';

type IconButtonProps = {
  icon: React.ReactElement;
  children?: React.ReactNode;
  className?: string;
} & Omit<ButtonProps, 'variant'>;

const IconButton: FC<IconButtonProps> = ({
  icon, children, className, ...rest
}) => {
  const cloned = cloneElement(icon, { className: clsx('icon-button-icon', icon.props.className) });

  return (
    <Button className={clsx('icon-button', className)} variant="outline" {...rest}>
      <span>
        {children}
      </span>
      {cloned}
    </Button>
  );
};

export default IconButton;
