import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './Legal.css';

const CONTENT = {
  fr: {
    title: 'Mentions légales',
    updated: 'Dernière mise à jour : 22 décembre 2026',
    sections: [
      {
        h: '1. Éditeur du site',
        body: (
          <>
            <p>Le site <strong>adaptations.eu</strong> est édité par <strong>Positive Adaptations</strong>, qui exploite la marque adaptation/s.</p>
            <ul>
              <li><strong>Forme juridique :</strong> société par actions simplifiée (SAS)</li>
              <li><strong>Capital social :</strong> 10 000 €</li>
              <li><strong>SIREN :</strong> 944 216 001</li>
              <li><strong>RCS :</strong> Nanterre 944 216 001</li>
              <li><strong>N° TVA intracommunautaire :</strong> FR83 944 216 001</li>
              <li><strong>Siège social :</strong> 9 place Jean Mermoz, 92270 Bois-Colombes, France</li>
              <li><strong>Directeur de la publication :</strong> Théo Cleret, directeur général</li>
              <li><strong>Contact :</strong> <a href="mailto:contact@adaptations.eu">contact@adaptations.eu</a></li>
            </ul>
          </>
        ),
      },
      {
        h: '2. Hébergeur',
        body: (
          <>
            <p>Le site est hébergé par <strong>Vercel Inc.</strong></p>
            <ul>
              <li><strong>Adresse :</strong> 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis</li>
              <li><strong>Site web :</strong> <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a></li>
            </ul>
          </>
        ),
      },
      {
        h: '3. Propriété intellectuelle',
        body: (
          <>
            <p>L'ensemble des contenus présents sur ce site — textes, graphismes, logos, icônes, images, vidéos, ainsi que la marque « adaptation/s » — est la propriété exclusive de Positive Adaptations ou de ses partenaires, et est protégé par le droit d'auteur et le droit des marques.</p>
            <p>Toute reproduction, représentation, modification, publication, transmission ou exploitation, totale ou partielle, des contenus du site, par quelque procédé que ce soit, sans autorisation écrite préalable de Positive Adaptations, est interdite et susceptible de constituer une contrefaçon sanctionnée par les articles L.335-2 et suivants du Code de la propriété intellectuelle.</p>
          </>
        ),
      },
      {
        h: '4. Liens hypertextes',
        body: (
          <p>Le site peut contenir des liens vers des sites tiers. Positive Adaptations n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu, leur disponibilité ou leurs pratiques en matière de protection des données personnelles.</p>
        ),
      },
      {
        h: '5. Responsabilité',
        body: (
          <p>Positive Adaptations met tout en œuvre pour assurer l'exactitude et la mise à jour des informations diffusées sur le site, mais ne saurait être tenue responsable des erreurs, omissions ou résultats obtenus par l'utilisation de ces informations. L'utilisation du site se fait sous la seule responsabilité de l'utilisateur.</p>
        ),
      },
      {
        h: '6. Droit applicable',
        body: (
          <p>Les présentes mentions légales sont soumises au droit français. Tout litige relatif à l'utilisation du site relèvera de la compétence exclusive des tribunaux français.</p>
        ),
      },
    ],
  },

  en: {
    title: 'Legal notice',
    updated: 'Last updated: 22 December 2026',
    sections: [
      {
        h: '1. Website publisher',
        body: (
          <>
            <p>The <strong>adaptations.eu</strong> website is published by <strong>Positive Adaptations</strong>, which operates the adaptation/s brand.</p>
            <ul>
              <li><strong>Legal form:</strong> simplified joint-stock company (société par actions simplifiée, SAS)</li>
              <li><strong>Share capital:</strong> €10,000</li>
              <li><strong>SIREN:</strong> 944 216 001</li>
              <li><strong>Trade and Companies Register (RCS):</strong> Nanterre 944 216 001</li>
              <li><strong>EU VAT number:</strong> FR83 944 216 001</li>
              <li><strong>Registered office:</strong> 9 place Jean Mermoz, 92270 Bois-Colombes, France</li>
              <li><strong>Publication director:</strong> Théo Cleret, Managing Director (directeur général)</li>
              <li><strong>Contact:</strong> <a href="mailto:contact@adaptations.eu">contact@adaptations.eu</a></li>
            </ul>
          </>
        ),
      },
      {
        h: '2. Hosting provider',
        body: (
          <>
            <p>The website is hosted by <strong>Vercel Inc.</strong></p>
            <ul>
              <li><strong>Address:</strong> 440 N Barranca Avenue #4133, Covina, CA 91723, United States</li>
              <li><strong>Website:</strong> <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a></li>
            </ul>
          </>
        ),
      },
      {
        h: '3. Intellectual property',
        body: (
          <>
            <p>All content on this website — texts, graphics, logos, icons, images, videos, and the “adaptation/s” trademark — is the exclusive property of Positive Adaptations or its partners, and is protected by copyright and trademark law.</p>
            <p>Any reproduction, representation, modification, publication, transmission or use, in whole or in part, of the website's content, by any means whatsoever, without the prior written consent of Positive Adaptations, is prohibited and may constitute an infringement punishable under Articles L.335-2 et seq. of the French Intellectual Property Code.</p>
          </>
        ),
      },
      {
        h: '4. Hyperlinks',
        body: (
          <p>The website may contain links to third-party websites. Positive Adaptations has no control over these websites and accepts no liability for their content, availability or personal data protection practices.</p>
        ),
      },
      {
        h: '5. Liability',
        body: (
          <p>Positive Adaptations makes every effort to ensure that the information on the website is accurate and up to date, but cannot be held liable for errors, omissions or results obtained from the use of this information. Users use the website at their own risk.</p>
        ),
      },
      {
        h: '6. Governing law',
        body: (
          <p>This legal notice is governed by French law. Any dispute relating to the use of the website falls under the exclusive jurisdiction of the French courts.</p>
        ),
      },
    ],
  },
};

const MentionsLegalesPage = () => {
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
        <p>{c.updated}</p>
      </section>

      <section className="legal-content">
        {c.sections.map((s) => (
          <article key={s.h}>
            <h2>{s.h}</h2>
            {s.body}
          </article>
        ))}
      </section>
    </div>
  );
};

export default MentionsLegalesPage;
