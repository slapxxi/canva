// libraries
import { type FC } from 'react';
// config
import { BUTTON_VARIANTS } from 'components/shared/Button/config';
// types
import type { ButtonProps } from 'components/shared/Button/types';

const Button: FC<ButtonProps> = ({
  children, variant, color, size, className,
}) => (
  <button
    className={BUTTON_VARIANTS({
      className, variant, color, size,
    })}
  >
    {children}
  </button>
);

export default Button;
