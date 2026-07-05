// components
import Button from 'components/shared/Button';
// config
import { CONTENT } from 'components/shared/GDPRNotice/config';

const GDPRNotice = () => (
  <div className="gdpr">
    <div>{CONTENT}</div>
    <Button className="gdpr-button" size="xs" variant="primary">Я согласен</Button>
  </div>
);

export default GDPRNotice;
