// components
import HowItWorksContent from 'components/how-it-works/Content';
import HowItWorksSidebar from 'components/how-it-works/Sidebar';
import SidebarLayout from 'components/layout/SidebarLayout';

const HowItWorksLayout = () => (
  <SidebarLayout className="howitworks-layout">
    <HowItWorksSidebar />
    <HowItWorksContent />
  </SidebarLayout>
);

export default HowItWorksLayout;
