// static
import hourglassIcon from 'assets/images/hourglass_icon.png';
import phoneIcon from 'assets/images/phone_icon.png';
import walletIcon from 'assets/images/wallet_icon.png';

export const HOW_THIS_WORKS_STEPS: { title: string, text: string, src: string }[] = [
  {
    title: 'Оформите заявку',
    text: 'У Вас это займет не больше 10 минут',
    src: phoneIcon,
  },
  {
    title: 'Дождитесь ответа',
    text: 'Мы дадим ответ в течение 1 минуты',
    src: hourglassIcon,
  },
  {
    title: 'Мгновенно получите деньги',
    text: 'На банковскую карту',
    src: walletIcon,
  },
];
