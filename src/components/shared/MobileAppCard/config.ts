// libraries
import { cva } from 'class-variance-authority';

export const MOBILE_CARD_VARIANTS = cva(
  'mobile-app-card',
  {
    variants: {
      size: {
        base: '',
        sm: 'mobile-app-card-sm',
      },
      layout: {
        horizontal: '',
        vertical: 'mobile-app-card-vertical',
      },
    },
    defaultVariants: {
      size: 'base',
      layout: 'horizontal',
    },
  },
);
