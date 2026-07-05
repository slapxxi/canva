// libraries
import type { FC } from 'react';
import clsx from 'clsx';
// config
import {
  DEFAULT_SLIDE_COUNT, GET_SLIDER_CONTROL_LIST,
} from 'components/shared/SliderControls/config';
// static
import IconArrowLeft from 'assets/images/icon_arrow_left.svg?react';
import IconArrowRight from 'assets/images/icon_arrow_right.svg?react';
import IconDot from 'assets/images/icon_dot.svg?react';

type SliderControlProps = {
  currentIndex?: number;
  slideCount?: number;
  className?: string;
  showArrows?: boolean;
  scale?: boolean;
};

const SliderControls: FC<SliderControlProps> = ({
  currentIndex, className, slideCount = DEFAULT_SLIDE_COUNT, showArrows = false, scale = false,
}) => (
  <div className={clsx('slider-controls', className, { 'slider-controls-scale': scale })}>
    {showArrows && (
    <button className="slider-controls-button" disabled>
      <IconArrowLeft className="slider-controls-arrow" />
    </button>
    )}

    {GET_SLIDER_CONTROL_LIST(slideCount).map((value, index) => (
      <button key={value} className={clsx('slider-controls-button', { 'slider-controls-button-active': index === currentIndex })}>
        <IconDot className="slider-controls-dot" />
      </button>
    ))}

    {showArrows && (
    <button className="slider-controls-button slider-controls-button-active">
      <IconArrowRight className="slider-controls-arrow" />
    </button>
    )}
  </div>
);

export default SliderControls;
