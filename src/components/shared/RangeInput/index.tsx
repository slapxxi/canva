// libraries
import type { FC } from 'react';
import Slider, { type SliderProps } from 'rc-slider';

type RangeInputProps = {
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  marks?: string[];
} & Omit<SliderProps, 'marks'>;

const RangeInput:FC<RangeInputProps> = ({
  min, max, step, marks, value, ...rest
}) => (
  <div>
    <Slider max={max} min={min} prefixCls="range-input" step={step} value={value} {...rest} />
    <div className="range-input-mark">
      {marks && marks.map((mark) => (
        <span key={mark}>{mark}</span>
      ))}
    </div>
  </div>
);

export default RangeInput;
