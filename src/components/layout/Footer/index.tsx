// libraries
import type { FC } from 'react';
import { Link } from 'react-router-dom';
// components
import MobileAppCard from 'components/shared/MobileAppCard';
// config
import { FOOTER_LEGAL_TEXT, LEGAL_INFO_LIST, SECTIONS_LIST } from 'components/layout/Footer/config';
// static
import Logo from 'assets/images/canva_logo.svg?react';

const Footer: FC = () => (
  <footer className="footer">
    <div className="footer-container">
      <header className="footer-header">
        <div className="footer-header-logo">
          <Link className="footer-header-link" title="Canva" to="/">
            <Logo className="logo" />
          </Link>
        </div>
        <MobileAppCard className="footer-header-card footer-header-card-lg" />
        <MobileAppCard className="footer-header-card footer-header-card-sm" layout="vertical" />
      </header>

      <div className="footer-sections">
        {SECTIONS_LIST.map((section) => (
          <section key={section.title} className="footer-section">
            <h2 className="footer-section-title">
              {section.title}
            </h2>
            <ul className="footer-section-list">
              {section.links.map((link) => (
                <li key={link}>
                  <Link className="footer-link" to="/">{link}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="footer-map">
        <Link className="footer-link" to="/">Карта сайта</Link>
      </div>

      <div className="footer-legal">
        {LEGAL_INFO_LIST.map((item) => (
          <p key={item.id} className="footer-legal-text">
            {item.text}
          </p>
        ))}
      </div>

      <div className="footer-legal">
        <p className="footer-legal-text">
          {FOOTER_LEGAL_TEXT}
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
