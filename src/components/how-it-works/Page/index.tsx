// components
import HowItWorksBanner from 'components/how-it-works/Banner';
import HowItWorksHeader from 'components/how-it-works/Header';
import HowItWorksLayout from 'components/how-it-works/Layout';
import Footer from 'components/layout/Footer';
import Header from 'components/layout/Header';

const HowItWorksPage: React.FC = () => (
  <>
    <Header />
    <HowItWorksHeader />
    <HowItWorksBanner />
    <HowItWorksLayout />
    <Footer />
  </>
);

export default HowItWorksPage;
