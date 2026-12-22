import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header, Footer } from './components/Layout';
import HomePage from './pages/HomePage';
import PlateformePage from './pages/Plateforme';
import RessourcesClimatPage from './pages/RessourcesClimat';
import RessourcesPage from './pages/Ressources';
import AProposPage from './pages/APropos';
import ContactPage from './pages/Contact';
import CarrieresPage from './pages/Carrieres';
import ConfidentialitePage from './pages/Confidentialite';
import MentionsLegalesPage from './pages/MentionsLegales';
import SecuritePage from './pages/Securite';
import { ConsentProvider, ConsentBanner } from './components/CookieConsent';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <ConsentProvider>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/plateforme" element={<PlateformePage />} />
            <Route path="/cas-usage/ressources" element={<RessourcesClimatPage />} />
            <Route path="/actualites" element={<RessourcesPage />} />
            <Route path="/a-propos" element={<AProposPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/carrieres" element={<CarrieresPage />} />
            <Route path="/confidentialite" element={<ConfidentialitePage />} />
            <Route path="/mentions-legales" element={<MentionsLegalesPage />} />
            <Route path="/securite" element={<SecuritePage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <ConsentBanner />
      </ConsentProvider>
    </BrowserRouter>
  );
}

export default App;
