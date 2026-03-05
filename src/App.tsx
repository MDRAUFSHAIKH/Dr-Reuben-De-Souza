import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Procedures } from './pages/Procedures';
import { ProcedureDetail } from './pages/ProcedureDetail';
import { Reviews } from './pages/Reviews';
import { Contact } from './pages/Contact';
import { Booking } from './pages/Booking';
import { FAQ } from './pages/FAQ';
import { SEO } from './components/SEO';
import { CallBackPopup } from './components/CallBackPopup';
import { BackToTop } from './components/BackToTop';

const LegalPage = ({ title, content }: { title: string; content: string }) => (
  <div className="pt-32 pb-20 px-4 max-w-4xl mx-auto min-h-screen">
    <h1 className="text-4xl font-serif font-bold mb-8">{title}</h1>
    <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-6">
      {content.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
    </div>
  </div>
);

export default function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Small timeout to ensure the element is rendered in the DOM
      const timer = setTimeout(() => {
        const element = document.getElementById(hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return (
    <HelmetProvider>
      <div className="min-h-screen bg-white font-sans text-slate-900">
        <SEO />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/procedures" element={<Procedures />} />
            <Route path="/procedures/:slug" element={<ProcedureDetail />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/book" element={<Booking />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/privacy" element={<LegalPage title="Privacy Policy" content="Your privacy is important to us. We collect minimal information required for appointment scheduling and medical consultation. All data is handled in accordance with medical privacy standards." />} />
            <Route path="/terms" element={<LegalPage title="Terms of Service" content="By using this website, you agree to our terms of service. This website is for informational purposes and does not constitute medical advice." />} />
            <Route path="/disclaimer" element={<LegalPage title="Medical Disclaimer" content="The information on this website is for general informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition." />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        <CallBackPopup />
        <BackToTop />
      </div>
    </HelmetProvider>
  );
}
