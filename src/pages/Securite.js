import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './Legal.css';

const SUPPORT = 'support@adaptations.eu';
const Support = () => <a href={`mailto:${SUPPORT}`}><strong>{SUPPORT}</strong></a>;

const CONTENT = {
  fr: {
    title: 'Signaler une vulnérabilité',
    body: (
      <p>Vous pensez avoir trouvé une vulnérabilité sur un service d'adaptation/s ? Écrivez-nous à <Support /> en décrivant le problème et la façon de le reproduire. Nous accusons réception sous 5 jours ouvrés et vous tenons informé de sa correction. Nous ne poursuivons pas un signalement fait de bonne foi, sans atteinte aux données ni au service.</p>
    ),
  },
  en: {
    title: 'Report a vulnerability',
    body: (
      <p>Think you have found a vulnerability in an adaptation/s service? Write to us at <Support />, describing the problem and how to reproduce it. We acknowledge receipt within 5 working days and keep you informed of its fix. We will not take action against a report made in good faith, without harm to data or to the service.</p>
    ),
  },
};

const SecuritePage = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language && i18n.language.startsWith('en') ? 'en' : 'fr';
  const c = CONTENT[lang];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="legal-page" lang={lang}>
      <section className="legal-hero">
        <h1>{c.title}</h1>
      </section>
      <section className="legal-content">
        <article>{c.body}</article>
      </section>
    </div>
  );
};

export default SecuritePage;
