// libraries
import type { FC } from 'react';
// components
import SliderControls from 'components/shared/SliderControls';
// config
import { RATINGS_LIST } from 'components/landing/Rating/config';

const Rating: FC = () => (
  <section className="rating">
    <h2 className="rating-title section-title">Рейтинг</h2>

    <ul className="rating-list">
      {RATINGS_LIST.map((item) => (
        <li key={item.id} className="rating-card card card-subdued">
          <span className="rating-card-rating">
            {item.rating}
          </span>
          {item.src && <img alt="img" className="rating-card-logo" data-name={item.dataName} src={item.src} />}
          {item.text && <span className="rating-card-text">{item.text}</span>}
        </li>
      ))}
    </ul>

    <div className="rating-controls">
      <SliderControls showArrows />
    </div>
  </section>
);

export default Rating;
