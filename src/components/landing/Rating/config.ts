// static
import bankiLogo from 'assets/images/bankiru_logo.svg';
import mheightLogo from 'assets/images/mheight_logo.png';
import sravniLogo from 'assets/images/sravni_logo.png';

export const RATINGS_LIST: { id: string, rating: string, src?: string, text?: string, dataName: string }[] = [
  {
    id: '1',
    rating: '5,0',
    src: bankiLogo,
    dataName: 'bankiru',
  },
  {
    id: '2',
    rating: '4,13',
    src: sravniLogo,
    dataName: 'sravni',
  },
  {
    id: '3',
    rating: '4,0',
    src: mheightLogo,
    dataName: 'mheight',
  },
  {
    id: '4',
    rating: '15',
    text: 'место в рейтинге Финуслуги',
    dataName: '',
  },
];
