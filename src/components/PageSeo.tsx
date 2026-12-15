import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
type SeoCopy = {
  title: string
  description: string
}

const seoByPath: Record<string, Record<'fr' | 'en', SeoCopy>> = {
  '/': {
    fr: {
      title: 'La Colongette Antsirabe | Hôtel, Restaurant et Piscine',
      description: 'Séjournez à La Colongette Antsirabe : chambres élégantes, restaurant, piscine, spa et salles d’événements au cœur de Madagascar.',
    },
    en: {
      title: 'La Colongette Antsirabe | Hotel, Restaurant & Pool',
      description: 'Stay at La Colongette Antsirabe: elegant rooms, restaurant, pool, spa and event spaces in the heart of Madagascar.',
    },
  },
  '/chambres-suites': {
    fr: {
      title: 'Chambres & Suites à Antsirabe | La Colongette',
      description: 'Découvrez les chambres et suites de La Colongette à Antsirabe : confort raffiné, équipements modernes et service attentionné.',
    },
    en: {
      title: 'Rooms & Suites in Antsirabe | La Colongette',
      description: 'Discover La Colongette rooms and suites in Antsirabe: refined comfort, modern amenities and attentive service.',
    },
  },
  '/restaurant': {
    fr: {
      title: 'Restaurant & Gastronomie à Antsirabe | La Colongette',
      description: 'Savourez une cuisine soignée dans le restaurant de La Colongette à Antsirabe, dans un cadre élégant et convivial.',
    },
    en: {
      title: 'Restaurant & Dining in Antsirabe | La Colongette',
      description: 'Enjoy refined cuisine at La Colongette restaurant in Antsirabe, in an elegant and welcoming setting.',
    },
  },
  '/piscine-bien-etre': {
    fr: {
      title: 'Piscine & Bien-être à Antsirabe | La Colongette',
      description: 'Profitez de la piscine et des services bien-être de La Colongette pour une parenthèse détente à Antsirabe.',
    },
    en: {
      title: 'Pool & Wellness in Antsirabe | La Colongette',
      description: 'Enjoy the pool and wellness services at La Colongette for a relaxing stay in Antsirabe.',
    },
  },
  '/reunions-evenements': {
    fr: {
      title: 'Réceptions & Événements à Antsirabe | La Colongette',
      description: 'Organisez séminaires, mariages et réceptions à La Colongette avec des espaces modulables et un service dédié à Antsirabe.',
    },
    en: {
      title: 'Events & Receptions in Antsirabe | La Colongette',
      description: 'Host seminars, weddings and receptions at La Colongette with flexible spaces and dedicated service in Antsirabe.',
    },
  },
  '/decouvrir-antsirabe': {
    fr: {
      title: 'Découvrir Antsirabe | Guide & Activités | La Colongette',
      description: 'Explorez Antsirabe depuis La Colongette : architecture, marchés, thermes, paysages des hauts plateaux et expériences locales.',
    },
    en: {
      title: 'Discover Antsirabe | Guide & Activities | La Colongette',
      description: 'Explore Antsirabe from La Colongette: architecture, markets, thermal springs, highland landscapes and local experiences.',
    },
  },
  '/contact': {
    fr: {
      title: 'Contact & Réservation à Antsirabe | La Colongette',
      description: 'Contactez La Colongette à Antsirabe, consultez les coordonnées et préparez votre réservation en toute simplicité.',
    },
    en: {
      title: 'Contact & Reservations in Antsirabe | La Colongette',
      description: 'Contact La Colongette in Antsirabe, find directions and prepare your reservation with ease.',
    },
  },
  '/confidentialite': {
    fr: {
      title: 'Politique de confidentialité | La Colongette',
      description: 'Consultez la politique de confidentialité et les informations sur le traitement de vos données personnelles par La Colongette.',
    },
    en: {
      title: 'Privacy Policy | La Colongette',
      description: 'Read La Colongette’s privacy policy and learn how your personal data is processed.',
    },
  },
}

function setMeta(attribute: 'name' | 'property', value: string, content: string) {
  let element = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${value}"]`)

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, value)
    document.head.appendChild(element)
  }

  element.content = content
}

export default function PageSeo({ pathname }: { pathname: string }) {
  const { i18n } = useTranslation()
  const language = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'fr'

  useEffect(() => {
    if (pathname.startsWith('/admin')) return

    const copy = seoByPath[pathname]?.[language] ?? seoByPath['/'][language]
    const canonicalUrl = `${window.location.origin}${pathname === '/' ? '/' : pathname}`

    document.title = copy.title
    document.documentElement.lang = language
    setMeta('name', 'description', copy.description)
    setMeta('property', 'og:title', copy.title)
    setMeta('property', 'og:description', copy.description)
    setMeta('property', 'og:url', canonicalUrl)

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl
  }, [pathname, language])

  return null
}
