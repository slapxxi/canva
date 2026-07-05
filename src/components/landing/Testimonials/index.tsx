// libraries
import type { FC } from 'react';
// components
import Testimonial from 'components/landing/Testimonials/Testimonial';
import IconButton from 'components/shared/IconButton';
import SliderControls from 'components/shared/SliderControls';
// config
import { TESTIMONIALS_LIST } from 'components/landing/Testimonials/config';
// static
import IconArrowRightFancy from 'assets/images/icon_arrow_right_fancy.svg?react';

const Testimonials: FC = () => (
  <section className="testimonials">
    <h2 className="section-title testimonials-title">Отзывы</h2>

    <div className="testimonials-items">
      {TESTIMONIALS_LIST.map((review) => (
        <Testimonial key={review.id} author={review.author} datetime={review.datetime} text={review.text} />
      ))}
    </div>

    <div className="testimonials-controls">
      <SliderControls className="testimonials-controls-lg" showArrows slideCount={3} />
      <SliderControls className="testimonials-controls-sm" currentIndex={0} scale slideCount={5} />
    </div>

    <div className="testimonials-info">
      <p className="testimonials-info-text">
        Отзывы о Ccanva от
        {' '}
        <span className="highlight">заемщиков со всей КЗ</span>
        . Вы можете
        оставить свой отзыв о работе нашей компании в нашей группе или
        прислать его в службу поддержки и он обязательно будет опубликован!
      </p>
      <div>
        <IconButton icon={<IconArrowRightFancy />} size="sm">
          Оставить отзыв
        </IconButton>
      </div>
    </div>
  </section>
);

export default Testimonials;
