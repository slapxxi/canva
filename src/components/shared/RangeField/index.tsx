// libraries
import {
  type ChangeEvent, type FC, useId, useState,
} from 'react';
// components
import RangeInput from 'components/shared/RangeInput';
// helpers
import { clampIntToStep } from 'helpers/clamp';
import { formatNumber } from 'helpers/format';

type RangeFieldProps = {
  value: number;
  min: number;
  max: number;
  step: number;
  label: string;
  marks: string[]
  unit?: string;
  onChange: (value: number) => void;
};

const RangeField: FC<RangeFieldProps> = ({
  value, min, max, step, marks, onChange, label, unit,
}) => {
  const inputId = useId();
  const [inputValue, setInputValue] = useState(value);
  const formattedValue = formatNumber(inputValue);

  const handleNumberChange: React.EventHandler<ChangeEvent<HTMLInputElement>> = (event) => {
    const { value: currentValue } = event.currentTarget;
    const normalizedValue = currentValue.replace(/[^\d.]/g, '');

    setInputValue(Number(normalizedValue) || 0);
  };

  const handleRangeChange = (rangeValue: number | number[]) => {
    if (typeof rangeValue === 'number') {
      onChange(rangeValue);
      setInputValue(rangeValue);
    }
  };

  const handleBlur = () => {
    let v = Number(inputValue);

    v = clampIntToStep({
      value: v, min, max, step,
    });

    onChange(v);
    setInputValue(v);
  };

  return (
    <div className="range-field">
      <div className="range-field-row">
        <label className="range-field-label" htmlFor={inputId}>
          {label}
        </label>
        <label className="range-field-input-container" htmlFor={inputId}>
          <input
            className="range-field-input"
            id={inputId}
            onBlur={handleBlur}
            onChange={handleNumberChange}
            placeholder={label}
            value={formattedValue}
          />
          {unit && <pre className="range-field-unit">{unit}</pre>}
        </label>
      </div>

      <div>
        <RangeInput
          className="range-field-slider"
          marks={marks}
          max={max}
          min={min}
          onChange={handleRangeChange}
          step={step}
          value={value}
        />
      </div>
    </div>
  );
};

export default RangeField;
