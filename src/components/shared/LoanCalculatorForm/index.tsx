// libraries
import { type FC, useState } from 'react';
import clsx from 'clsx';
// components
import Button from 'components/shared/Button';
import RangeField from 'components/shared/RangeField';
// config
import {
  AMOUNT_MARKS, LOAN_AMOUNT_MAX, LOAN_AMOUNT_MIN, LOAN_AMOUNT_STEP, LOAN_TERM_MAX, LOAN_TERM_MIN, LOAN_TERM_STEP, TERM_MARKS,
} from 'components/shared/LoanCalculatorForm/config';
// helpers
import { addDays } from 'helpers/date';
import { formatCurrency, formatDate } from 'helpers/format';
import { calculateLoanTotal } from 'helpers/loan';
import { pluralizeRu } from 'helpers/pluralize';

type FormLoanCalculatorProps = {
  className?: string;
};

const LoanCalculatorForm: FC<FormLoanCalculatorProps> = ({ className }) => {
  const [loanAmount, setLoanAmount] = useState(() => LOAN_AMOUNT_MIN);
  const [loanTerm, setLoanTerm] = useState(() => LOAN_TERM_MIN);

  const loanTermEnd = addDays(new Date(), loanTerm);
  const loanTotal = calculateLoanTotal(loanAmount, loanTerm);
  const resultAmount = formatCurrency(loanAmount);
  const resultTerm = formatDate(loanTermEnd);
  const resultTotal = formatCurrency(loanTotal);
  const previousAmount = formatCurrency(loanAmount);
  const termUnit = pluralizeRu({
    number: loanTerm, one: 'день', few: ' дня', many: 'дней',
  });

  const handleChangeAmount = (amount: number) => {
    setLoanAmount(amount);
  };

  const handleChangeTerm = (term:number) => {
    setLoanTerm(term);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form action="/" className={clsx('form-loan-calculator', className)} method="POST" onSubmit={handleSubmit}>
      <RangeField
        label="Сумма"
        marks={AMOUNT_MARKS}
        max={LOAN_AMOUNT_MAX}
        min={LOAN_AMOUNT_MIN}
        onChange={handleChangeAmount}
        step={LOAN_AMOUNT_STEP}
        unit="₸"
        value={loanAmount}
      />

      <RangeField
        label="Период"
        marks={TERM_MARKS}
        max={LOAN_TERM_MAX}
        min={LOAN_TERM_MIN}
        onChange={handleChangeTerm}
        step={LOAN_TERM_STEP}
        unit={termUnit}
        value={loanTerm}
      />

      <Button size="xl" variant="primary">Получить бесплатно</Button>

      <div className="form-loan-calculator-result">
        <div className="form-loan-calculator-result-cell">
          <div className="form-loan-calculator-result-th">Вы берете</div>
          <div>
            <em className="form-loan-calculator-result-strong">
              {resultAmount}
            </em>
          </div>
        </div>

        <div className="form-loan-calculator-result-cell">
          <div>До (включительно)</div>
          <div>
            <em className="form-loan-calculator-result-strong">
              {resultTerm}
            </em>
          </div>
        </div>

        <div className="form-loan-calculator-result-cell">
          <div>Вы возвращаете</div>
          <div>
            <s>{previousAmount}</s>
            {' '}
            <strong className="form-loan-calculator-result-highlight">
              {resultTotal}
            </strong>
          </div>
        </div>
      </div>

      {/*       <td><em className="form-loan-calculator-result-strong">{resultAmount}</em></td> */}
      {/*       <td><em className="form-loan-calculator-result-strong">{resultTerm}</em></td> */}
    </form>
  );
};

export default LoanCalculatorForm;
