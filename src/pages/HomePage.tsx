import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { ComplianceBanner } from '../components/ComplianceBanner';
import { Hero } from '../components/Hero';
import { HowItWorks } from '../components/HowItWorks';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { TeamTrustSection } from '../components/TeamTrustSection';
import { FAQ } from '../components/FAQ';
import { CallToAction } from '../components/CallToAction';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { Footer } from '../components/Footer';

export function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo) {
      setTimeout(() => {
        const element = document.getElementById(location.state.scrollTo);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [location]);

  return (
    <div className="min-h-screen">
      <Header />
      <ComplianceBanner />
      <div id="products">
        <Hero />
      </div>
      <div id="how-it-works">
        <HowItWorks />
      </div>
      <TeamTrustSection />
      <WhyChooseUs />
      <div id="faq">
        <FAQ />
      </div>
      <CallToAction />
      <div id="contact">
        <DisclaimerBanner />
      </div>
      <Footer />
    </div>
  );
}
