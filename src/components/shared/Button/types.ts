// libraries
import type { VariantProps } from 'class-variance-authority';
// config
import type { BUTTON_VARIANTS } from 'components/shared/Button/config';

type ButtonVariantsProps = VariantProps<typeof BUTTON_VARIANTS>;

export type ButtonProps = {
  className?: string;
  children?: React.ReactNode;
} & ButtonVariantsProps;
