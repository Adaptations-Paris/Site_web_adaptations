import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './Legal.css';

// Date de mise en ligne de cette version de la politique.
const PUBLICATION_DATE = { fr: '22 décembre 2026', en: '22 December 2026' };

const DPO = 'dpo@adaptations.eu';
const Dpo = () => <a href={`mailto:${DPO}`}><strong>{DPO}</strong></a>;
const Cnil = () => <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>;

const CONTENT = {
  fr: {
    title: 'Politique de confidentialité',
    updated: 'Dernière mise à jour :',
    tableHead: ['Situation', 'Données', 'Finalité', 'Base légale', 'Durée de conservation'],
    tableRows: [
      ['Vous nous écrivez via le formulaire de contact ou par e-mail', 'Prénom, nom, e-mail, société, fonction, message', 'Répondre à votre demande', 'Intérêt légitime ; mesures précontractuelles', '3 ans après notre dernier échange'],
      ['Vous téléchargez un livre blanc', 'Nom, e-mail, société, fonction', 'Vous envoyer le livre blanc et vous recontacter pour vous présenter nos services', 'Intérêt légitime', '3 ans après votre dernier contact'],
      ['Vous êtes client ou prospect', 'Coordonnées professionnelles, échanges, contrats', 'Gestion de la relation commerciale et des contrats', 'Exécution du contrat ; intérêt légitime', 'Clients : durée de la relation + 5 ans ; prospects : 3 ans après votre dernier contact'],
      ['Vous êtes candidat', "CV, échanges, comptes rendus d'entretien", 'Recrutement', 'Mesures précontractuelles', '2 ans après le dernier contact'],
      ['Vous participez à une réunion enregistrée', 'Image, voix, propos, transcription', 'Compte rendu de la réunion', "Intérêt légitime ; vous êtes informé avant l'enregistrement", 'Durée du dossier concerné'],
      ['Vous êtes client, fournisseur ou partenaire', 'Factures, coordonnées professionnelles', 'Comptabilité et facturation', 'Obligation légale', '10 ans (pièces comptables)'],
      ['Vous utilisez nos outils et services', "Journaux de connexion et d'activité", 'Sécurité de nos systèmes', 'Intérêt légitime', '365 jours'],
    ],
    sections: [
      {
        h: '1. Qui sommes-nous ?',
        body: (
          <>
            <p>Le responsable du traitement de vos données personnelles est <strong>Positive Adaptations</strong>, société par actions simplifiée au capital de 10 000 €, immatriculée au RCS de Nanterre sous le numéro 944 216 001, dont le siège social est situé 9 place Jean Mermoz, 92270 Bois-Colombes, et qui exploite la marque adaptation/s.</p>
            <p>Pour toute question sur vos données ou pour exercer vos droits, écrivez-nous à <Dpo />.</p>
          </>
        ),
      },
      {
        h: '2. Quelles données traitons-nous, pourquoi et combien de temps ?',
        table: true,
        after: <p>Nous ne vendons pas vos données et ne les utilisons pas à des fins de publicité ciblée.</p>,
      },
      {
        h: '3. Utilisateurs de la plateforme adaptation/s',
        body: (
          <>
            <p>Lorsque vous utilisez la plateforme adaptation/s pour le compte de votre employeur ou d'un client, c'est cette organisation qui est responsable du traitement de vos données (identité, e-mail professionnel, rôle, journaux d'activité). adaptation/s agit alors en tant que <strong>sous-traitant</strong>, uniquement sur ses instructions et selon le contrat qui la lie à cette organisation.</p>
            <p>Ces données sont conservées pendant la durée du contrat, puis supprimées au plus tard 37 jours après sa fin, sauvegardes comprises, sauf obligation légale. Pour exercer vos droits, adressez-vous en priorité à cette organisation ; vous pouvez aussi nous écrire à <a href={`mailto:${DPO}`}>{DPO}</a> et nous lui transmettrons votre demande.</p>
            <p>Les données de vos organisations ne sont pas utilisées pour entraîner des modèles d'intelligence artificielle.</p>
          </>
        ),
      },
      {
        h: '4. Qui peut accéder à vos données ?',
        body: (
          <>
            <p>Vos données sont accessibles aux seules personnes d'adaptation/s qui en ont besoin pour les finalités ci-dessus. Nous faisons appel à des prestataires techniques qui les traitent pour notre compte, encadrés par un contrat de sous-traitance :</p>
            <ul>
              <li>hébergement de la plateforme : hébergeur cloud, données hébergées en France ;</li>
              <li>authentification des utilisateurs de la plateforme : prestataire spécialisé, données hébergées dans l'Union européenne ;</li>
              <li>analyse de documents par intelligence artificielle : service cloud d'IA, données traitées dans l'Union européenne ;</li>
              <li>messagerie, documents et visioconférence : suite bureautique en ligne, données en Europe ;</li>
              <li>gestion commerciale et comptabilité : éditeurs de logiciels spécialisés ;</li>
              <li>site web : hébergeur web, bureau d'enregistrement du nom de domaine et outils de formulaires.</li>
            </ul>
            <p>La liste nominative de nos sous-traitants est disponible sur demande à <Dpo />.</p>
          </>
        ),
      },
      {
        h: "5. Transferts hors de l'Union européenne",
        body: (
          <p>Certains de nos prestataires sont des sociétés établies hors de l'Union européenne, notamment aux États-Unis, même lorsque vos données sont hébergées en Europe. Ces transferts sont encadrés par les garanties prévues par le RGPD : décision d'adéquation de la Commission européenne lorsqu'elle existe, à défaut clauses contractuelles types.</p>
        ),
      },
      {
        h: '6. Comment protégeons-nous vos données ?',
        body: (
          <p>Nous appliquons des mesures de sécurité adaptées : chiffrement des données au repos et des échanges avec la plateforme, authentification à deux facteurs sur nos outils, accès limités aux personnes qui en ont besoin, journalisation, sauvegardes testées et sensibilisation de l'équipe. En cas de violation de données présentant un risque pour vous, nous en informons la CNIL dans les 72 heures et, si le risque est élevé, les personnes concernées.</p>
        ),
      },
      {
        h: '7. Vos droits',
        body: (
          <>
            <p>Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, de portabilité et d'opposition sur vos données, ainsi que du droit de définir des directives sur leur sort après votre décès.</p>
            <p>Pour les exercer, écrivez à <Dpo />. Nous vous répondons dans un délai d'un mois, qui peut être prolongé de deux mois pour les demandes complexes ; nous pourrons vous demander de justifier de votre identité en cas de doute.</p>
            <p>Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire une réclamation auprès de la CNIL (<Cnil />).</p>
          </>
        ),
      },
      {
        h: '8. Cookies',
        body: (
          <>
            <p>Le site adaptation/s ne dépose aucun cookie publicitaire ni de mesure d'audience. Il utilise uniquement :</p>
            <ul>
              <li>l'enregistrement, dans votre navigateur, de votre choix concernant les cookies, conservé 6 mois ;</li>
              <li>avec votre accord seulement, les cookies d'Elfsight, le prestataire qui affiche notre fil d'actualités LinkedIn sur la page Actualités.</li>
            </ul>
            <p>Vous pouvez donner ou retirer votre accord à tout moment grâce au lien « Gérer les cookies » en bas de chaque page. Si vous refusez, le fil n'est pas affiché et un lien vers notre page LinkedIn le remplace.</p>
          </>
        ),
      },
      {
        h: '9. Modifications',
        body: (
          <p>Nous pouvons modifier cette politique pour tenir compte de l'évolution de nos services ou de la réglementation. La date de dernière mise à jour figure en haut de cette page.</p>
        ),
      },
    ],
  },

  en: {
    title: 'Privacy policy',
    updated: 'Last updated:',
    tableHead: ['Situation', 'Data', 'Purpose', 'Legal basis', 'Retention period'],
    tableRows: [
      ['You write to us via the contact form or by email', 'First name, last name, email, company, job title, message', 'Responding to your request', 'Legitimate interest; pre-contractual measures', '3 years after our last exchange'],
      ['You download a white paper', 'Name, email, company, job title', 'Sending you the white paper and contacting you to present our services', 'Legitimate interest', '3 years after your last contact'],
      ['You are a client or prospect', 'Business contact details, exchanges, contracts', 'Managing the business relationship and contracts', 'Performance of a contract; legitimate interest', 'Clients: duration of the relationship + 5 years; prospects: 3 years after your last contact'],
      ['You are a job applicant', 'CV, exchanges, interview notes', 'Recruitment', 'Pre-contractual measures', '2 years after the last contact'],
      ['You take part in a recorded meeting', 'Image, voice, statements, transcript', 'Minutes of the meeting', 'Legitimate interest; you are informed before the recording starts', 'Duration of the matter concerned'],
      ['You are a client, supplier or partner', 'Invoices, business contact details', 'Accounting and invoicing', 'Legal obligation', '10 years (accounting records)'],
      ['You use our tools and services', 'Connection and activity logs', 'Security of our systems', 'Legitimate interest', '365 days'],
    ],
    sections: [
      {
        h: '1. Who are we?',
        body: (
          <>
            <p>The controller of your personal data is <strong>Positive Adaptations</strong>, a simplified joint-stock company (société par actions simplifiée) with share capital of €10,000, registered with the Nanterre Trade and Companies Register (RCS) under number 944 216 001, whose registered office is at 9 place Jean Mermoz, 92270 Bois-Colombes, France, and which operates the adaptation/s brand.</p>
            <p>For any question about your data, or to exercise your rights, write to us at <Dpo />.</p>
          </>
        ),
      },
      {
        h: '2. What data do we process, why, and for how long?',
        table: true,
        after: <p>We do not sell your data and do not use it for targeted advertising.</p>,
      },
      {
        h: '3. Users of the adaptation/s platform',
        body: (
          <>
            <p>When you use the adaptation/s platform on behalf of your employer or a client, that organisation is the controller of your data (identity, business email, role, activity logs). adaptation/s then acts as a <strong>processor</strong>, solely on that organisation's instructions and in accordance with the contract between them.</p>
            <p>This data is kept for the duration of the contract, then deleted no later than 37 days after it ends, backups included, unless the law requires otherwise. To exercise your rights, please contact that organisation first; you may also write to us at <a href={`mailto:${DPO}`}>{DPO}</a> and we will forward your request to it.</p>
            <p>Your organisations' data is not used to train artificial intelligence models.</p>
          </>
        ),
      },
      {
        h: '4. Who can access your data?',
        body: (
          <>
            <p>Your data is accessible only to the people at adaptation/s who need it for the purposes above. We use technical service providers that process it on our behalf, under a data processing agreement:</p>
            <ul>
              <li>platform hosting: cloud hosting provider, data hosted in France;</li>
              <li>authentication of platform users: specialised provider, data hosted in the European Union;</li>
              <li>AI-based document analysis: cloud AI service, data processed in the European Union;</li>
              <li>email, documents and video conferencing: online office suite, data in Europe;</li>
              <li>sales management and accounting: specialised software publishers;</li>
              <li>website: web host, domain name registrar and form tools.</li>
            </ul>
            <p>A list of our processors by name is available on request from <Dpo />.</p>
          </>
        ),
      },
      {
        h: '5. Transfers outside the European Union',
        body: (
          <p>Some of our providers are companies established outside the European Union, notably in the United States, even when your data is hosted in Europe. These transfers are covered by the safeguards provided for by the GDPR: an adequacy decision of the European Commission where one exists, otherwise standard contractual clauses.</p>
        ),
      },
      {
        h: '6. How do we protect your data?',
        body: (
          <p>We apply appropriate security measures: encryption of data at rest and of exchanges with the platform, two-factor authentication on our tools, access limited to the people who need it, logging, tested backups and security awareness for our team. In the event of a data breach that poses a risk to you, we notify the CNIL (the French data protection authority) within 72 hours and, if the risk is high, the people concerned.</p>
        ),
      },
      {
        h: '7. Your rights',
        body: (
          <>
            <p>You have the right to access, rectify, erase, restrict, port and object to the processing of your data, as well as the right to give instructions on what happens to it after your death.</p>
            <p>To exercise these rights, write to <Dpo />. We reply within one month, which may be extended by two months for complex requests; we may ask you to prove your identity if there is any doubt.</p>
            <p>If you believe your rights are not being respected, you may lodge a complaint with the CNIL (<Cnil />).</p>
          </>
        ),
      },
      {
        h: '8. Cookies',
        body: (
          <>
            <p>The adaptation/s website sets no advertising or audience measurement cookies. It only uses:</p>
            <ul>
              <li>a record, in your browser, of your cookie choice, kept for 6 months;</li>
              <li>only with your consent, the cookies of Elfsight, the provider that displays our LinkedIn news feed on the News page.</li>
            </ul>
            <p>You can give or withdraw your consent at any time with the “Manage cookies” link at the bottom of every page. If you decline, the feed is not displayed and a link to our LinkedIn page replaces it.</p>
          </>
        ),
      },
      {
        h: '9. Changes',
        body: (
          <p>We may change this policy to reflect changes to our services or to regulations. The date of the last update is shown at the top of this page.</p>
        ),
      },
    ],
  },
};

const DataTable = ({ head, rows }) => (
  <div className="legal-table-wrap">
    <table className="legal-table">
      <thead>
        <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[0] + row[1]}>
            {row.map((cell, i) => (
              <td key={head[i]} data-label={head[i]}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const ConfidentialitePage = () => {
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
        <p>{c.updated} {PUBLICATION_DATE[lang]}</p>
      </section>

      <section className="legal-content">
        {c.sections.map((s) => (
          <article key={s.h}>
            <h2>{s.h}</h2>
            {s.table && <DataTable head={c.tableHead} rows={c.tableRows} />}
            {s.body}
            {s.after}
          </article>
        ))}
      </section>
    </div>
  );
};

export default ConfidentialitePage;
