// libraries
import type { FC } from 'react';
// components
import Documents from 'components/landing/Documents';
import FreeOffer from 'components/landing/FreeOffer';
import Hero from 'components/landing/Hero';
import HowItWorks from 'components/landing/HowItWorks';
import LatestNews from 'components/landing/LatestNews';
import Rating from 'components/landing/Rating';
import Stats from 'components/landing/Stats';
import Testimonials from 'components/landing/Testimonials';
import Footer from 'components/layout/Footer';
import Header from 'components/layout/Header';
import AppBanner from 'components/shared/AppBanner';
import GDPRNotice from 'components/shared/GDPRNotice';

const LandingPage: FC = () => (
  <>
    <AppBanner />

    <Header transparent />

    <main>
      <Hero />
      <HowItWorks />
      <Rating />
      <LatestNews />
      <FreeOffer />
      <Testimonials />
      <Documents />
      <Stats />
    </main>

    <Footer />
    <GDPRNotice />
  </>
);

export default LandingPage;
