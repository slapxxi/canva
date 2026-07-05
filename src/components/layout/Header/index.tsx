// libraries
import { type FC, useId } from 'react';
import { Link, NavLink } from 'react-router-dom';
import clsx from 'clsx';
// components
import MenuButton from 'components/landing/MenuButton';
import Menu from 'components/layout/Menu';
import Button from 'components/shared/Button';
// config
import { NAV_ITEMS } from 'components/layout/Header/config';
// static
import Logo from 'assets/images/canva_logo.svg?react';
import IconChevronDown from 'assets/images/icon_chevron_down.svg?react';
import IconUser from 'assets/images/icon_user.svg?react';

type HeaderProps = {
  transparent?: boolean;
};

const Header: FC<HeaderProps> = ({ transparent }) => {
  const menuId = useId();

  return (
    <>
      <header className={clsx('header', transparent && 'header-transparent')}>
        <div className="header-container">
          <div className="header-topnav">
            <MenuButton menuId={menuId} />
            <Link className="header-logo" title="Canva" to="/">
              <Logo className="logo logo-sm" />
            </Link>

            {transparent
              ? <Button className="header-topnav-button" color="inverse" variant="outline">Личный кабинет</Button>
              : <Button className="header-topnav-button" color="em" variant="outline">Личный Кабинет</Button>}

            <div className="round-badge header-topnav-user">
              <IconUser className="header-topnav-user-icon" />
            </div>
          </div>

          <nav className="header-nav">
            <ul className="header-nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <NavLink to={item.href}>
                    {item.text}
                    <IconChevronDown className="header-nav-icon" />
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <Menu menuId={menuId} />
    </>
  );
};

export default Header;
