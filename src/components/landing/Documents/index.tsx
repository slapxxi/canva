// components
import IconButton from 'components/shared/IconButton';
import SliderControls from 'components/shared/SliderControls';
// config
import { DOCUMENTS_LIST } from 'components/landing/Documents/config';
// static
import IconArrowRightFancy from 'assets/images/icon_arrow_right_fancy.svg?react';

const Documents: React.FC = () => (
  <div className="docs">
    <section>
      <h2 className="docs-title section-title">Документы и свидетельства</h2>

      <ul className="docs-list">
        {DOCUMENTS_LIST.map((doc) => (
          <li key={doc.id} className="docs-item">
            <img alt="a certificate" className="docs-item-img" src={doc.src} />
            <a className="docs-item-link" href={doc.src} rel="noreferrer" target="_blank">
              {doc.text}
            </a>
          </li>
        ))}
      </ul>

      <div className="docs-controls">
        <SliderControls currentIndex={1} scale slideCount={3} />
      </div>

      <div className="docs-footer">
        <IconButton icon={<IconArrowRightFancy />} size="sm">Все документы</IconButton>
      </div>
    </section>
  </div>
);

export default Documents;
