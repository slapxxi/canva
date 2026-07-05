// libraries
import { useId } from 'react';
// components
import Button from 'components/shared/Button';
// static
import appIcon from 'assets/images/app_icon.png';
import IconClose from 'assets/images/icon_close.svg?react';
import IconStars from 'assets/images/icon_stars.svg?react';

const AppBanner: React.FC = () => {
  const id = useId();

  return (
    <div className="appbanner">
      <label className="appbanner-icon" htmlFor={id}>
        <IconClose />
      </label>

      <input className="appbanner-input" id={id} type="checkbox" />

      <div className="appbanner-content">
        <img alt="App Icon" className="appbanner-content-icon" src={appIcon} />
        <div className="appbanner-content-container">
          <h2 className="appbanner-content-title">Ccanva APP</h2>
          <p className="appbanner-content-text">Ускорь получение займа с помощью приложения</p>
          <IconStars />
        </div>
        <Button className="appbanner-content-button" variant="primary">Скачать</Button>
      </div>
    </div>
  );
};

export default AppBanner;
