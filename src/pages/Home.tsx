import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { BedDouble, UtensilsCrossed, Waves, PartyPopper, Heart, Sparkles, ArrowRight } from 'lucide-react'
import Hero from '@/components/Hero'
import AnimatedSection from '@/components/AnimatedSection'
import SectionHeading from '@/components/SectionHeading'
import ImageGallery from '@/components/ImageGallery'
import { useGalleryImages } from '@/hooks/useGallery'

const services = [
  { key: 'service1', icon: BedDouble, image: '/images/Photo-chambre.jpg', link: '/chambres-suites' },
  { key: 'service2', icon: UtensilsCrossed, image: '/images/Photo-Bar-et-Restaurants-1200.jpg', link: '/restaurant' },
  { key: 'service3', icon: Waves, image: '/images/Photo-Gallerie-2-1200.jpg', link: '/piscine-bien-etre' },
  { key: 'service4', icon: PartyPopper, image: '/images/Photo-Evenements-1200.jpg', link: '/reunions-evenements' },
]

const sisterHotels = [
  { key: 'sister1', image: '/images/3.jpg', url: 'https://www.hotel-royal-palace.com' },
  { key: 'sister2', image: '/images/marina.png', url: 'https://www.hotelmarinabeach.com' },
  { key: 'sister3', image: '/images/images.jpg', url: 'https://www.hotel-vezobeach.com' },
]

const specialOffers = [
  {
    key: 'offer1',
    image: '/images/Photo-chambre.jpg',
    icon: Heart,
  },
  {
    key: 'offer2',
    image: '/images/spa/spa-1.jpg',
    icon: Sparkles,
  },
]

export default function Home() {
  const { t } = useTranslation()

  const homeGallery = useGalleryImages()
    .filter((img) => ['rooms', 'restaurant', 'pool', 'discover'].includes(img.category))
    .slice(0, 8)

  return (
    <>
      <Hero />

      {/* Breathing room after the inline mobile booking bar and desktop overlap. */}
      <div className="h-8 md:h-14" />

      {/* Introduction */}
      <AnimatedSection className="container-luxe py-20 md:py-28 font-iosevka">
        <SectionHeading
          eyebrow={t('home.introEyebrow')}
          title={t('home.introTitle')}
          text={t('home.introText')}
        />
      </AnimatedSection>

      {/* Services showcase */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-luxe">
          <SectionHeading eyebrow={t('home.servicesEyebrow')} title={t('home.servicesTitle')} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {services.map((s, idx) => (
              <AnimatedSection key={s.key} delay={idx * 0.1}>
                <Link to={s.link} className="group block bg-white rounded-md overflow-hidden shadow-card h-full">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={s.image}
                      alt={t(`home.${s.key}Title`)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <s.icon className="text-gold-500 mb-3" size={24} />
                    <h3 className="font-sans text-lg text-charcoal mb-2">{t(`home.${s.key}Title`)}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{t(`home.${s.key}Text`)}</p>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Special offers */}
      <section className="relative py-20 md:py-28 bg-charcoal overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true">
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full border border-gold-300" />
          <div className="absolute -bottom-40 right-0 h-[30rem] w-[30rem] rounded-full border border-gold-300" />
        </div>
        <div className="container-luxe">
          <SectionHeading eyebrow={t('home.offersEyebrow')} title={t('home.offersTitle')} light />
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 mt-14 md:grid-cols-2">
            {specialOffers.map((offer, idx) => (
              <AnimatedSection key={offer.key} delay={idx * 0.12}>
                <article className="group flex h-full flex-col overflow-hidden rounded-md border border-white/15 bg-white/[0.04] transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-[0_24px_60px_rgba(0,0,0,0.24)]">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={offer.image}
                      alt={t(`home.${offer.key}Title`)}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-charcoal/60 text-gold-400 backdrop-blur-sm">
                      <offer.icon size={21} strokeWidth={1.5} />
                    </div>
                    <span className="absolute right-4 top-4 text-gold-400 text-xs tracking-[0.3em]">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <span className="mb-3 h-px w-10 bg-gold-500" />
                    <h3 className="font-serif text-xl md:text-2xl text-white mb-3">
                      {t(`home.${offer.key}Title`)}
                    </h3>
                    <p className="flex-1 text-white/65 text-sm leading-6 mb-6">
                      {t(`home.${offer.key}Text`)}
                    </p>
                    <Link
                      to="/contact#booking"
                      className="inline-flex items-center gap-3 text-gold-400 text-xs uppercase tracking-widest2 transition-colors hover:text-gold-300"
                    >
                      {t('common.discoverMore')}
                      <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <AnimatedSection className="container-luxe py-20 md:py-28">
        <SectionHeading eyebrow={t('home.galleryEyebrow')} title={t('home.galleryTitle')} />
        <div className="mt-14">
          <ImageGallery images={homeGallery} columns={4} />
        </div>
      </AnimatedSection>

      {/* Sister hotels */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-luxe">
          <SectionHeading eyebrow={t('home.sisterEyebrow')} title={t('home.sisterTitle')} text={t('home.sisterText')} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
            {sisterHotels.map((h) => (
              <a key={h.key} href={h.url} target="_blank" rel="noopener noreferrer" className="block bg-white rounded-md overflow-hidden shadow-card">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={h.image} alt={t(`home.${h.key}Name`)} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-lg mb-1">{t(`home.${h.key}Name`)}</h3>
                  <div className="text-gold-600 text-xs uppercase tracking-widest2 mb-3">{t(`home.${h.key}Location`)}</div>
                  <p className="text-sm text-gray-600">{t(`home.${h.key}Text`)}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24 overflow-hidden">
        <img src="/images/Photo-Gallerie-2-1200.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 container-luxe text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">{t('home.ctaTitle')}</h2>
          <p className="text-white/80 mb-8">{t('home.ctaText')}</p>
          <Link to="/contact#booking" className="btn-gold">
            {t('common.bookNow')}
          </Link>
        </div>
      </section>
    </>
  )
}
