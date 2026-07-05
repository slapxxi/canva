// libraries
import { Link } from 'react-router-dom';
// components
import FirstLoanFreeBlock from 'components/shared/FirstLoanFreeBlock';
import LoanCalculatorForm from 'components/shared/LoanCalculatorForm';
// config
import { LINKS_LIST } from 'components/how-it-works/Sidebar/config';

const HowItWorksSidebar = () => (
  <div className="howitworks-sidebar">
    <ul className="howitworks-sidebar-list">
      {LINKS_LIST.map((link) => (
        <li>
          <Link className="howitworks-sidebar-link" to={link.href}>
            {link.text}
          </Link>
        </li>
      ))}
    </ul>

    <FirstLoanFreeBlock className="howitworks-sidebar-extra" />

    <div className="howitworks-sidebar-calc card">
      <LoanCalculatorForm className="howitworks-sidebar-calc-form" />
    </div>
  </div>
);

export default HowItWorksSidebar;
