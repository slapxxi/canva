// libraries
import type { FC } from 'react';
import { Link } from 'react-router-dom';
// components
import MenuButton from 'components/landing/MenuButton';
import Button from 'components/shared/Button';
import MobileAppCard from 'components/shared/MobileAppCard';
// config
import { NAV_ITEMS } from 'components/layout/Menu/config';
// static
import Logo from 'assets/images/canva_logo.svg?react';
import IconArrowRightFancy from 'assets/images/icon_arrow_right_fancy.svg?react';
import IconChevronDown from 'assets/images/icon_chevron_down.svg?react';
import IconUser from 'assets/images/icon_user.svg?react';

type MenuProps = {
  menuId: string;
};

const Menu: FC<MenuProps> = ({ menuId }) => (
  <div className="menu">
    <header className="menu-header">
      <div className="menu-topnav">
        <MenuButton menuId={menuId} />
        <Link className="header-logo" to="/">
          <Logo className="logo logo-sm" />
        </Link>
      </div>
      <nav className="menu-personal">
        <a href="/">
          <span>
            Личный кабинет
          </span>
          <div className="round-badge menu-personal-badge">
            <IconUser />
          </div>
        </a>
      </nav>
    </header>

    <nav className="menu-nav">
      <ul className="menu-nav-list">
        {NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <Link className="menu-nav-item" to={item.href}>
              <IconChevronDown className="menu-nav-icon" />
              <span>
                {item.text}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>

    <div className="menu-payment">
      <Button className="menu-payment-button" size="xs" variant="secondary">
        <span>Внести платеж</span>
        <IconArrowRightFancy className="menu-payment-icon" />
      </Button>
    </div>

    <MobileAppCard className="menu-card" layout="vertical" />
  </div>
);

export default Menu;
