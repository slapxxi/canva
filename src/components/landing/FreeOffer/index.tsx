// libraries
import type { FC } from 'react';
// components
import Button from 'components/shared/Button';
// static
import freeOfferImage from 'assets/images/free_offer.png';

const FreeOffer: FC = () => (
  <div className="free-offer">
    <div className="free-offer-container">
      <div className="free-offer-inner">
        <p className="free-offer-text">
          <strong className="free-offer-text-highlight">
            Первый заём — бесплатно*
          </strong>
          <br />
          на срок до 21 дня
          <br />
          на сумму до 30 000 ₸
        </p>
        <Button className="free-offer-button" size="xl" variant="primary">Получить бесплатно</Button>
        <small className="free-offer-small">Доступно только для первого займа</small>
      </div>

      <svg aria-hidden className="free-offer-img">
        <image className="free-offer-img-image" xlinkHref={freeOfferImage} />
      </svg>
    </div>
  </div>
);

export default FreeOffer;
