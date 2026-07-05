// libraries
import type { FC } from 'react';
import clsx from 'clsx';
import { type VariantProps } from 'class-variance-authority';
// constants
import { SCREENS } from 'constants/screens';
// config
import { MOBILE_CARD_VARIANTS } from 'components/shared/MobileAppCard/config';
// static
import appIcon from 'assets/images/app_icon.png';
import appIconSm from 'assets/images/app_icon_sm.png';
import BadgeAppleStore from 'assets/images/badge_appstore.svg?react';
import BadgeGooglePlay from 'assets/images/badge_googleplay.svg?react';

type MobileAppCardVariantsProps = VariantProps<typeof MOBILE_CARD_VARIANTS>;

type MobileAppCardProps = {
  className?: string;
} & MobileAppCardVariantsProps;

const MobileAppCard: FC<MobileAppCardProps> = ({
  className, size, layout = 'horizontal',
}) => (
  <div className={MOBILE_CARD_VARIANTS({ className: clsx('card', className), size, layout })}>
    <div className="mobile-app-card-content">
      <picture>
        <source
          media={`(max-width: ${SCREENS.MD_MAX}px)`}
          srcSet={appIconSm}
        />
        <img
          alt="App icon"
          className="mobile-app-card-icon"
          src={layout === 'vertical' ? appIconSm : appIcon}
        />
      </picture>

      <div className="mobile-app-card-content-inner">
        <h2 className="mobile-app-card-title">Займы онлайн</h2>
        <p className="mobile-app-card-text">Приложение Ccanva для андроида и iOS</p>
      </div>
    </div>

    {layout === 'vertical' && <hr className="mobile-app-card-hr" />}

    <div className="between mobile-app-card-footer">
      <a className="mobile-app-card-link" href="/">
        <BadgeGooglePlay className="mobile-app-card-badge" />
      </a>
      <a className="mobile-app-card-link" href="/">
        <BadgeAppleStore className="mobile-app-card-badge" />
      </a>
    </div>
  </div>
);

export default MobileAppCard;
