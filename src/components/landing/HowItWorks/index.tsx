// libraries
import { type FC, Fragment } from 'react';
// components
import IconButton from 'components/shared/IconButton';
import MobileAppCard from 'components/shared/MobileAppCard';
// config
import { HOW_THIS_WORKS_STEPS } from 'components/landing/HowItWorks/config';
// static
import IconArrowRightDots from 'assets/images/icon_arrow_right_dots.svg?react';
import IconArrowRightFancy from 'assets/images/icon_arrow_right_fancy.svg?react';

const HowItWorks: FC = () => (
  <section className="howthisworks">
    <div className="howthisworks-container">
      <h2 className="howthisworks-title section-title">Как это работает</h2>

      <ol className="howthisworks-steps">
        {HOW_THIS_WORKS_STEPS.map((step, index) => (
          <Fragment key={step.title}>
            <li className="howthisworks-step card">
              <div aria-hidden className="howthisworks-step-bullet">{index + 1}</div>
              <img alt="" className="howthisworks-step-img" src={step.src} />
              <div>
                { index === 0 ? (
                  <h2 className="howthisworks-step-title">
                    <a href="/">{step.title}</a>
                  </h2>
                )
                  : <h2 className="howthisworks-step-title">{step.title}</h2>}
                <p className="howthisworks-step-text">{step.text}</p>
              </div>
            </li>
            <IconArrowRightDots className="howthisworks-steps-icon" />
          </Fragment>
        ))}
      </ol>

      <div className="howthisworks-details">
        <div>
          <p className="howthisworks-details-text">
            Оформить заём можно
            {' '}
            <span className="highlight">круглосуточно</span>
            , в выходные и праздники.
            Подать заявку вы можете не только с компьютера, но и с любого мобильного устройства
          </p>
          <IconButton icon={<IconArrowRightFancy />} size="sm">Как получить на карту</IconButton>
        </div>

        <MobileAppCard className="howthisworks-details-card" layout="vertical" size="sm" />
      </div>
    </div>
  </section>
);

export default HowItWorks;
