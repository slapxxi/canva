// libraries
import { cva } from 'class-variance-authority';

export const BUTTON_VARIANTS = cva(
  'button',
  {
    variants: {
      variant: {
        outline: 'button-outline',
        fill: 'button-fill',
        primary: 'button-primary',
        secondary: 'button-secondary',
      },
      color: {
        base: '',
        em: 'button-em',
        inverse: 'button-inverse',
      },
      size: {
        base: '',
        xs: 'button-xs',
        sm: 'button-sm',
        lg: 'button-lg',
        xl: 'button-xl',
      },
    },
    defaultVariants: {
      variant: 'fill',
      color: 'base',
      size: 'base',
    },
  },
);
