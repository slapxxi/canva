// libraries
import type { FC } from 'react';
// components
import FirstLoanFreeBlock from 'components/shared/FirstLoanFreeBlock';
import LoanCalculatorForm from 'components/shared/LoanCalculatorForm';

const Hero: FC = () => (
  <section className="hero">
    <div className="hero-container">
      <FirstLoanFreeBlock className="hero-content" />

      <div className="hero-calculator card">
        <LoanCalculatorForm className="hero-calculator-form" />
        <div className="hero-calculator-footer">
          <a className="hero-calculator-link" href="/">Промокод</a>
          <a className="hero-calculator-link" href="/">А что если я не успеваю вернуть вовремя?</a>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
