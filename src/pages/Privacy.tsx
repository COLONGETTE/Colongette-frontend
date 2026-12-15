import { useTranslation } from 'react-i18next'
import { Mail, ShieldCheck } from 'lucide-react'

type PolicySection = {
  title: string
  paragraphs?: string[]
  bullets?: string[]
}

const policy: Record<'fr' | 'en', { title: string; subtitle: string; updated: string; introduction: string; sections: PolicySection[]; contactTitle: string; contactText: string }> = {
  fr: {
    title: 'Politique de confidentialité',
    subtitle: 'Protection de vos données personnelles',
    updated: 'Dernière mise à jour : 15 décembre 2026',
    introduction: 'La Colongette accorde une attention particulière à la confidentialité de vos informations. Cette politique explique quelles données sont traitées lorsque vous consultez notre site, nous contactez ou adressez une demande de réservation ou d’événement.',
    sections: [
      {
        title: '1. Responsable du traitement',
        paragraphs: [
          'Le responsable du traitement est l’établissement La Colongette, situé Lot 512 C 61 Tsarasaotra, Route d’Ambositra, Antsirabe 110, Madagascar. Pour toute question relative à vos données, écrivez à reception@lacolongette.mg ou contact@hotel-la-colongette.com.',
          'L’identité juridique complète de l’entité exploitante peut être communiquée sur demande à ces coordonnées.',
        ],
      },
      {
        title: '2. Données traitées et finalités',
        paragraphs: ['Selon les fonctionnalités utilisées, nous pouvons traiter les catégories suivantes :'],
        bullets: [
          'Formulaire de contact et demandes liées aux événements : nom, adresse e-mail, téléphone si fourni, sujet, date ou nombre de participants et contenu de votre message. Ces informations servent à répondre à votre demande et à préparer un éventuel devis.',
          'Demandes de réservation : nom, adresse e-mail, téléphone si fourni, dates du séjour, nombre de chambres et de voyageurs, et chambre souhaitée. Elles servent à vérifier les disponibilités, traiter votre demande et vous répondre. L’envoi du formulaire constitue une demande, et non une réservation confirmée : l’hôtel doit vous confirmer celle-ci.',
          'Inscription à la newsletter : adresse e-mail, utilisée pour envoyer les actualités et offres demandées. Vous pouvez demander l’arrêt des envois à tout moment par e-mail.',
          'Administration du site : les informations de compte et de connexion des utilisateurs autorisés, ainsi que les informations nécessaires à la gestion des réservations, messages, abonnés et opérations du site.',
          'Données techniques : informations nécessaires au fonctionnement, à la sécurité et à la mesure des requêtes, telles que l’adresse IP traitée par les services d’hébergement ou les journaux techniques.',
        ],
      },
      {
        title: '3. Bases et caractère nécessaire des données',
        paragraphs: [
          'Les données fournies dans les formulaires sont utilisées pour répondre à votre demande, prendre des mesures précontractuelles à votre demande et, si une réservation est confirmée, gérer la relation correspondante. Certaines données techniques sont traitées pour assurer la sécurité et le bon fonctionnement du site. Les communications promotionnelles sont liées à votre demande d’inscription à la newsletter ; vous pouvez vous en désinscrire à tout moment.',
          'Les champs obligatoires sont nécessaires pour traiter la demande concernée. Si vous ne les renseignez pas, nous pourrions ne pas être en mesure d’y répondre. Évitez d’inclure des informations sensibles qui ne sont pas nécessaires.',
        ],
      },
      {
        title: '4. Destinataires et prestataires',
        paragraphs: [
          'Vos informations sont accessibles aux membres habilités de l’équipe de La Colongette, dans la mesure nécessaire à leurs missions. Les demandes des formulaires du site sont transmises à notre service de messagerie et envoyées par le prestataire Resend afin que nous puissions vous répondre. Les services techniques qui hébergent le site ou son API peuvent également traiter des données nécessaires à leur fonctionnement et à leur sécurité.',
          'La carte Google Maps intégrée et les polices chargées depuis Google Fonts peuvent transmettre des informations techniques à Google lorsque ces ressources sont chargées par votre navigateur. Facebook est proposé sous forme de lien externe. Les pratiques de ces services sont régies par leurs propres politiques de confidentialité.',
          'Nous ne vendons pas vos données personnelles. Nous ne les communiquons à d’autres tiers que lorsque cela est nécessaire au service, requis par la loi ou nécessaire à la défense de nos droits.',
        ],
      },
      {
        title: '5. Durée de conservation',
        paragraphs: [
          'Les demandes de contact, de réservation et d’événement sont conservées le temps nécessaire à leur traitement et au suivi de la relation, puis supprimées ou archivées avec un accès limité lorsque leur conservation reste nécessaire à la gestion d’un différend ou au respect d’obligations légales. Les données de réservation et de gestion sont conservées selon les obligations applicables à l’activité hôtelière et comptable.',
          'Les adresses de newsletter sont conservées jusqu’à votre désinscription. Les données de compte et journaux techniques sont conservés pendant la durée nécessaire à la gestion des accès et à la sécurité. Les prestataires peuvent appliquer leurs propres durées de conservation, décrites dans leurs politiques.',
        ],
      },
      {
        title: '6. Transferts et sécurité',
        paragraphs: [
          'Certains prestataires peuvent traiter des données depuis des pays autres que celui où vous vous trouvez, notamment pour l’envoi d’e-mails ou la fourniture de services techniques. Les informations disponibles sur le site ne permettent pas d’identifier tous les lieux de traitement ni les garanties propres à chaque prestataire. Vous pouvez nous contacter pour obtenir des précisions sur un traitement particulier.',
          'Nous prenons des mesures raisonnables pour protéger les données contre la perte, l’accès non autorisé, l’altération ou la divulgation. Aucun mode de transmission ou de stockage ne peut toutefois être garanti comme totalement sûr.',
        ],
      },
      {
        title: '7. Cookies, stockage local et services intégrés',
        paragraphs: [
          'Le site mémorise votre préférence de langue dans le stockage local de votre navigateur. Il utilise également un service worker pour mettre en cache certains fichiers du site afin d’en permettre le fonctionnement hors connexion. L’espace d’administration mémorise un jeton de connexion dans le stockage local de l’appareil utilisé ; cette partie est réservée au personnel autorisé.',
          'La carte Google Maps et les polices Google Fonts sont des ressources tierces. Leur chargement peut entraîner des échanges de données avec Google. Vous pouvez limiter le stockage ou les requêtes de votre navigateur via ses réglages ; certaines fonctions du site pourraient alors être affectées. Cette politique ne remplace pas les informations de confidentialité des fournisseurs tiers.',
        ],
      },
      {
        title: '8. Vos droits',
        paragraphs: [
          'Sous réserve des conditions prévues par la réglementation applicable, vous pouvez demander l’accès à vos données, leur rectification ou leur effacement, la limitation de leur traitement, vous opposer à certains traitements, demander la portabilité des données lorsque ce droit s’applique, ou retirer votre consentement lorsqu’un traitement repose sur celui-ci. Vous pouvez également vous opposer à tout moment aux messages de prospection et demander la désinscription de la newsletter.',
          'Pour exercer vos droits ou poser une question, contactez-nous à reception@lacolongette.mg ou contact@hotel-la-colongette.com. Nous pourrons vous demander des informations raisonnables pour vérifier votre identité. Vous pouvez également saisir l’autorité de protection des données compétente selon votre lieu de résidence et la réglementation applicable.',
        ],
      },
      {
        title: '9. Modifications de cette politique',
        paragraphs: ['Nous pouvons actualiser cette politique pour refléter l’évolution du site, de nos pratiques ou des règles applicables. La date de mise à jour affichée en haut de page indique la dernière révision.'],
      },
    ],
    contactTitle: 'Une question sur vos données ?',
    contactText: 'Notre équipe peut vous renseigner sur l’utilisation de vos informations personnelles.',
  },
  en: {
    title: 'Privacy Policy',
    subtitle: 'How we protect your personal data',
    updated: 'Last updated: 15 December 2026',
    introduction: 'La Colongette takes the privacy of your information seriously. This policy explains what data is processed when you visit our website, contact us, or submit a booking or event enquiry.',
    sections: [
      {
        title: '1. Data controller',
        paragraphs: [
          'The data controller is La Colongette, located at Lot 512 C 61 Tsarasaotra, Route d’Ambositra, Antsirabe 110, Madagascar. For privacy enquiries, email reception@lacolongette.mg or contact@hotel-la-colongette.com.',
          'The full legal identity of the operating entity can be requested using these contact details.',
        ],
      },
      {
        title: '2. Data we process and why',
        paragraphs: ['Depending on the features you use, we may process the following categories of data:'],
        bullets: [
          'Contact and event enquiries: name, email address, phone number if provided, subject, event date or guest count, and message content. We use these details to respond and prepare a possible quotation.',
          'Booking enquiries: name, email address, phone number if provided, stay dates, number of rooms and guests, and preferred room. We use them to check availability, handle your enquiry and reply. Submitting the form is a request, not a confirmed booking; the hotel must confirm it.',
          'Newsletter subscriptions: email address, used to send the news and offers requested. You may ask us to stop sending these emails at any time.',
          'Website administration: account and sign-in information for authorised users, and information needed to manage bookings, messages, subscribers and website operations.',
          'Technical data: information needed to operate and secure the website and process requests, such as IP addresses handled by hosting services or technical logs.',
        ],
      },
      {
        title: '3. Legal grounds and required information',
        paragraphs: [
          'Form information is used to respond to you, take steps at your request before entering into a contract and, if a booking is confirmed, manage the resulting relationship. Some technical data is processed to operate and secure the website. Promotional emails are associated with your newsletter subscription request; you can unsubscribe at any time.',
          'Required fields are needed to handle the relevant enquiry. If you do not provide them, we may be unable to respond. Please avoid including sensitive information that is not necessary.',
        ],
      },
      {
        title: '4. Recipients and service providers',
        paragraphs: [
          'Your information is available to authorised La Colongette staff as needed for their work. Website form enquiries are sent to our email service and delivered using Resend so that we can respond. Technical providers hosting the website or its API may also process data needed to operate and secure their services.',
          'The embedded Google Maps service and fonts loaded from Google Fonts may send technical information to Google when your browser loads these resources. Facebook is provided as an external link. Those services are governed by their own privacy policies.',
          'We do not sell personal data. We disclose it to other parties only when needed to provide the service, required by law or necessary to protect our rights.',
        ],
      },
      {
        title: '5. Data retention',
        paragraphs: [
          'Contact, booking and event enquiries are kept for as long as needed to handle them and follow up, then deleted or archived with restricted access when continued retention is necessary to manage a dispute or meet legal obligations. Booking and management records are retained in line with requirements applicable to hotel and accounting activities.',
          'Newsletter addresses are kept until you unsubscribe. Account data and technical logs are kept for as long as needed to manage access and security. Service providers may apply their own retention periods as described in their policies.',
        ],
      },
      {
        title: '6. International transfers and security',
        paragraphs: [
          'Some service providers may process data in countries other than the one where you are located, including for email delivery or technical services. The information available on this website does not identify every processing location or the safeguards used by each provider. Contact us for details about a specific processing activity.',
          'We take reasonable steps to protect data from loss, unauthorised access, alteration or disclosure. However, no method of transmission or storage can be guaranteed to be completely secure.',
        ],
      },
      {
        title: '7. Cookies, local storage and embedded services',
        paragraphs: [
          'The website remembers your language preference in your browser’s local storage. It also uses a service worker to cache some website files so they can be available offline. The administration area stores a sign-in token in local storage on the device being used; this area is restricted to authorised staff.',
          'Google Maps and Google Fonts are third-party resources. Loading them may involve data exchanges with Google. You can limit browser storage or requests through your browser settings; some website features may then be affected. This policy does not replace the privacy information provided by third-party services.',
        ],
      },
      {
        title: '8. Your rights',
        paragraphs: [
          'Subject to the conditions in applicable law, you may request access to, correction or deletion of your data, restriction of processing, object to certain processing, request data portability where available, or withdraw consent where processing is based on it. You may also object to marketing messages and unsubscribe from the newsletter at any time.',
          'To exercise your rights or ask a question, contact reception@lacolongette.mg or contact@hotel-la-colongette.com. We may ask for reasonable information to verify your identity. You may also contact the data protection authority competent for your location and applicable law.',
        ],
      },
      {
        title: '9. Changes to this policy',
        paragraphs: ['We may update this policy to reflect changes to the website, our practices or applicable rules. The updated date at the top of this page shows when it was last revised.'],
      },
    ],
    contactTitle: 'Questions about your data?',
    contactText: 'Our team can provide information about how your personal information is used.',
  },
}

export default function Privacy() {
  const { i18n } = useTranslation()
  const language = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'fr'
  const copy = policy[language]

  return (
    <div className="bg-cream-50 min-h-screen">
      <header className="bg-charcoal text-white pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="container-luxe max-w-5xl">
          <h1 className="font-serif text-3xl sm:text-5xl leading-tight">{copy.title}</h1>
          <p className="text-white/70 mt-4">{copy.subtitle}</p>
        </div>
      </header>

      <div className="container-luxe max-w-5xl py-10 sm:py-14">
        <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-gray-500 mb-8">
          <ShieldCheck size={18} className="text-gold-600" aria-hidden="true" />
          <span>{copy.updated}</span>
        </div>

        <p className="max-w-3xl text-gray-700 leading-8 mb-10">{copy.introduction}</p>

        <div className="space-y-9">
          {copy.sections.map((section) => (
            <section key={section.title} className="border-t border-gray-200 pt-7">
              <h2 className="font-serif text-xl sm:text-2xl text-charcoal mb-4">{section.title}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="text-gray-600 leading-7 mb-3">{paragraph}</p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-6 space-y-3 text-gray-600 leading-7">
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              )}
            </section>
          ))}
        </div>

        <aside className="mt-12 bg-white border border-gray-200 p-6 sm:p-8">
          <h2 className="font-serif text-xl text-charcoal mb-2">{copy.contactTitle}</h2>
          <p className="text-gray-600 mb-5">{copy.contactText}</p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 text-sm">
            <a href="mailto:reception@lacolongette.mg" className="inline-flex items-center gap-2 text-gold-700 hover:text-gold-800">
              <Mail size={16} aria-hidden="true" /> reception@lacolongette.mg
            </a>
            <a href="mailto:contact@hotel-la-colongette.com" className="inline-flex items-center gap-2 text-gold-700 hover:text-gold-800">
              <Mail size={16} aria-hidden="true" /> contact@hotel-la-colongette.com
            </a>
          </div>
        </aside>
      </div>
    </div>
  )
}
