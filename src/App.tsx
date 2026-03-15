import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { ProductLandingPage } from './pages/ProductLandingPage';
import { ApplicationPage } from './pages/ApplicationPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { AboutPage } from './pages/AboutPage';
import { TeamPage } from './pages/TeamPage';
import { ContactPage } from './pages/ContactPage';
import { BlogPage } from './pages/BlogPage';
import { LegalPage } from './pages/LegalPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { RefundPage } from './pages/RefundPage';
import { CookiesPage } from './pages/CookiesPage';
import { SuccessPage } from './pages/SuccessPage';
import { CancelPage } from './pages/CancelPage';
import { EstaUsaPage } from './pages/esta-usa';
import { EtaCanadaPage } from './pages/eta-canada';
import { EtaUkPage } from './pages/eta-uk';
import { EvisitorAustraliaPage } from './pages/evisitor-australia';
import { EtaNewZealandPage } from './pages/eta-new-zealand';
import { EtaSouthKoreaPage } from './pages/eta-south-korea';
import { EvisaTurkeyPage } from './pages/evisa-turkey';
import { EvisaIndiaPage } from './pages/evisa-india';
import { EvisaEgyptPage } from './pages/evisa-egypt';
import { EvisaVietnamPage } from './pages/evisa-vietnam';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/legal" element={<LegalPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/refund" element={<RefundPage />} />
        <Route path="/cookies" element={<CookiesPage />} />
        <Route path="/australia" element={<ApplicationPage />} />
        <Route path="/new-zealand" element={<ApplicationPage />} />
        <Route path="/esta-usa" element={<EstaUsaPage />} />
        <Route path="/eta-canada" element={<EtaCanadaPage />} />
        <Route path="/eta-uk" element={<EtaUkPage />} />
        <Route path="/evisitor-australia" element={<EvisitorAustraliaPage />} />
        <Route path="/eta-new-zealand" element={<EtaNewZealandPage />} />
        <Route path="/eta-south-korea" element={<EtaSouthKoreaPage />} />
        <Route path="/evisa-turkey" element={<EvisaTurkeyPage />} />
        <Route path="/evisa-india" element={<EvisaIndiaPage />} />
        <Route path="/evisa-egypt" element={<EvisaEgyptPage />} />
        <Route path="/evisa-vietnam" element={<EvisaVietnamPage />} />
        <Route path="/apply/:productCode" element={<ApplicationPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/cancel" element={<CancelPage />} />
        <Route path="/:productCode" element={<ProductLandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
