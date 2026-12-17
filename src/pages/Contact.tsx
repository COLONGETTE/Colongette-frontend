import { useTranslation } from 'react-i18next'
import { MapPin, Phone, Mail, Facebook } from 'lucide-react'
import PageHero from '@/components/PageHero'
import AnimatedSection from '@/components/AnimatedSection'
import SectionHeading from '@/components/SectionHeading'
import ContactForm from '@/components/ContactForm'
import GoogleMap from '@/components/GoogleMap'
import BookingBar from '@/components/BookingBar'
import BookingReservationForm from '@/components/BookingReservationForm'
import { BookingProvider } from '@/hooks/useBooking'

export default function Contact() {
  const { t } = useTranslation()

  return (
    <>
      <PageHero image="/images/contact.jpg" title={t('contact.heroTitle')} subtitle={t('contact.heroSubtitle')} />

      {/* Booking section */}
      <section id="booking" className="container-luxe -mt-10 relative z-20">
        <AnimatedSection>
          <BookingProvider>
            <div className="bg-white rounded-md shadow-soft-lg p-6 md:p-8">
              <h2 className="font-serif text-xl mb-1">{t('booking.title')}</h2>
              <p className="text-sm text-gray-500 mb-6">{t('booking.subtitle')}</p>
              <BookingBar floating={false} />
              <BookingReservationForm />
            </div>
          </BookingProvider>
        </AnimatedSection>
      </section>

      {/* Contact form + info */}
      <AnimatedSection className="container-luxe py-20 md:py-24 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <SectionHeading center={false} title={t('contact.formTitle')} text={t('contact.formText')} />
          <div className="mt-10">
            <ContactForm />
          </div>
        </div>

        <div>
          <h3 className="font-serif text-xl mb-6">{t('contact.infoTitle')}</h3>
          <div className="space-y-6 text-sm">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-gold-500 mt-0.5 shrink-0" />
              <div>
                <div className="font-medium text-charcoal">{t('contact.addressLabel')}</div>
                <a
                  href="https://www.google.com/maps/place/La+Colongette/@-19.871282,47.0407483,797m/data=!3m1!1e3!4m9!3m8!1s0x21e50f0003dcacdf:0x4a829903e68eec3c!5m2!4m1!1i2!8m2!3d-19.871282!4d47.0433286!16s%2Fg%2F11z4s5d709?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-600 transition-colors hover:text-gold-600 focus-visible:text-gold-600"
                >
                  {t('contact.address')}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone size={18} className="text-gold-500 mt-0.5 shrink-0" />
              <div>
                <div className="font-medium text-charcoal">{t('contact.phoneInfoLabel')}</div>
                <a href="tel:+261385404040" className="text-gray-600 hover:text-gold-600 block">+261 38 54 040 40</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail size={18} className="text-gold-500 mt-0.5 shrink-0" />
              <div>
                <div className="font-medium text-charcoal">{t('contact.emailInfoLabel')}</div>
                <a href="mailto:reception@lacolongette.mg" className="text-gray-600 hover:text-gold-600 block">
                  reception@lacolongette.mg
                </a>
                <a href="mailto:contact@hotel-la-colongette.com" className="text-gray-600 hover:text-gold-600 block">
                  contact@hotel-la-colongette.com
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <h3 className="font-serif text-xl mb-4">{t('contact.socialTitle')}</h3>
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/p/H%C3%B4tel-La-Colongette-Antsirabe-61584117556406/"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-gold-600 hover:bg-gold-500 hover:text-white transition-colors"
                aria-label="Facebook La Colongette"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Map */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-luxe">
          <SectionHeading title={t('contact.mapTitle')} />
          <div className="mt-10">
            <GoogleMap />
          </div>
        </div>
      </section>
    </>
  )
}
