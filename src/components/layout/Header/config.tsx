// constants
import { ROUTES } from 'constants/routes';

export const NAV_ITEMS: { id: string, text: string, href:string }[] = [
  { id: '1', text: 'О нас', href: '/about' },
  { id: '2', text: 'Как это работает', href: ROUTES.howItWorks.path },
  { id: '3', text: 'Как получить', href: '/how-to-get' },
  { id: '4', text: 'Как погасить', href: '/how-to-pay' },
  { id: '5', text: 'Продукты', href: ROUTES.products.path },
  { id: '6', text: 'Вопросы и ответы', href: '/faq' },
];
