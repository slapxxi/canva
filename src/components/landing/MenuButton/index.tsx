// libraries
import type { FC } from 'react';
// static
import IconMenu from 'assets/images/icon_menu.svg?react';

type MenuButtonProps = {
  menuId: string;
};

const MenuButton: FC<MenuButtonProps> = ({ menuId }) => (
  <button className="menu-btn">
    <input className="menu-btn-toggle" id={menuId} type="checkbox" />
    <label htmlFor={menuId}>
      <IconMenu className="menu-btn-icon" />
    </label>
  </button>
);

export default MenuButton;
