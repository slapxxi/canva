// libraries
import type { FC } from 'react';
import clsx from 'clsx';
// components
import Button from 'components/shared/Button';
// static
import heroCardSm from 'assets/images/hero_card_sm.png';

type FirstLoanFreeBlockProps = {
  className?: string;
};

const FirstLoanFreeBlock: FC<FirstLoanFreeBlockProps> = ({ className }) => (
  <div className={clsx('first-loan-free-block', className)}>
    <h2 className="first-loan-free-block-title">
      Первый заем
      {' '}
      <strong className="first-loan-free-block-title-highlight">бесплатно*</strong>
    </h2>
    <p className="first-loan-free-block-text">
      До 30 000
      {' '}
      <strong>₸</strong>
      , до 21 дня
    </p>
    <Button className="first-loan-free-block-button" variant="fill">Деньги у вас в 9:42</Button>
    <img alt="" className="first-loan-free-block-img" src={heroCardSm} />
  </div>
);

export default FirstLoanFreeBlock;
