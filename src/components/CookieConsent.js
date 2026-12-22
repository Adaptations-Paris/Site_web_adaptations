import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './CookieConsent.css';

// Seul contenu soumis à consentement : le fil LinkedIn d'Elfsight (page Actualités).
// Le choix est conservé 6 mois dans le navigateur, puis redemandé.
const STORAGE_KEY = 'adaptations_consent';
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 182;

const readChoice = () => {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved.linkedin !== 'boolean') return null;
    if (Date.now() - new Date(saved.date).getTime() > MAX_AGE_MS) return null;
    return saved.linkedin;
  } catch {
    return null;
  }
};

const ConsentContext = createContext(null);

export const ConsentProvider = ({ children }) => {
  const [linkedin, setLinkedin] = useState(readChoice);
  const [open, setOpen] = useState(false);

  const save = useCallback((value) => {
    const wasAccepted = linkedin === true;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ linkedin: value, date: new Date().toISOString() }));
    } catch {
      // Stockage indisponible : le choix vaut pour la visite en cours.
    }
    setLinkedin(value);
    setOpen(false);
    // Le script Elfsight déjà chargé ne se décharge pas : on recharge la page pour l'arrêter.
    if (wasAccepted && !value) window.location.reload();
  }, [linkedin]);

  const value = useMemo(() => ({
    linkedin: linkedin === true,
    accept: () => save(true),
    refuse: () => save(false),
    reopen: () => setOpen(true),
    showBanner: linkedin === null || open,
  }), [linkedin, open, save]);

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
};

export const useConsent = () => useContext(ConsentContext);

export const ConsentBanner = () => {
  const { t } = useTranslation();
  const { showBanner, accept, refuse } = useConsent();
  if (!showBanner) return null;

  return (
    <div className="consent-banner" role="dialog" aria-live="polite" aria-label={t('consent.title')}>
      <p>
        {t('consent.text')}{' '}
        <Link to="/confidentialite">{t('consent.more')}</Link>
      </p>
      <div className="consent-actions">
        <button type="button" className="consent-btn" onClick={refuse}>{t('consent.refuse')}</button>
        <button type="button" className="consent-btn" onClick={accept}>{t('consent.accept')}</button>
      </div>
    </div>
  );
};
