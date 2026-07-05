// constants
import { ROUTES } from 'constants/routes';
// helpers
import { formatCurrency } from 'helpers/format';

export const DEFAULT_CATEGORY = 'all';

/* make eslint stfu */
/* eslint-disable no-magic-numbers */
const amounts: number[] = [
  1.5,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  15,
  20,
  30,
  40,
  50,
  60,
  70,
  99,
  100,
];

const items = amounts.map((amount) => ({
  id: `${amount}`,
  href: ROUTES.product.path,
  title: `${formatCurrency(amount * 1000)}`,
}));

export const CATEGORIES: { id: string; title: string, items: { id: string, title: string, href: string }[] }[] = [
  {
    id: 'all',
    title: 'Все займы',
    items,
  },
  {
    id: 'under-15',
    title: 'До 15 000 ₸',
    items: items.slice(5, 10),
  },
  {
    id: 'under-30',
    title: 'До 30 000 ₸',
    items: items.slice(10),
  },
  {
    id: 'under-100',
    title: 'До 100 000 ₸',
    items: items.slice(15),
  },
];
