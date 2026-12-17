import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Facebook, MapPin, Phone, Mail } from 'lucide-react'
import { useState } from 'react'
import { api } from '@/utils/api'

export default function Footer() {
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [subscribing, setSubscribing] = useState(false)

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubscribing(true)
    try {
      await api.subscribeNewsletter(email)
      setSubscribed(true)
      setEmail('')
    } catch {
      console.error('[La Colongette] Newsletter signup failed')
    } finally {
      setSubscribing(false)
    }
  }

  return (
    <footer className="bg-charcoal text-white/80">
      <div className="container-luxe py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* About */}
        <div>
          <div className="font-serif text-xl text-white tracking-wider mb-4">La Colongette</div>
          <p className="text-sm leading-relaxed">{t('footer.aboutText')}</p>
          <div className="flex items-center gap-4 mt-5">
            <a href="https://www.facebook.com/p/H%C3%B4tel-La-Colongette-Antsirabe-61584117556406/" target="_blank" rel="noreferrer" aria-label="Facebook La Colongette" className="hover:text-gold-500 transition-colors">
              <Facebook size={20} />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <div className="text-white uppercase tracking-widest2 text-xs mb-5 font-medium">{t('footer.linksTitle')}</div>
          <ul className="space-y-3 text-sm">
            <li><Link to="/chambres-suites" className="hover:text-gold-500 transition-colors">{t('nav.rooms')}</Link></li>
            <li><Link to="/restaurant" className="hover:text-gold-500 transition-colors">{t('nav.restaurant')}</Link></li>
            <li><Link to="/piscine-bien-etre" className="hover:text-gold-500 transition-colors">{t('nav.spa')}</Link></li>
            <li><Link to="/reunions-evenements" className="hover:text-gold-500 transition-colors">{t('nav.events')}</Link></li>
            <li><Link to="/decouvrir-antsirabe" className="hover:text-gold-500 transition-colors">{t('nav.discover')}</Link></li>
            <li><Link to="/contact" className="hover:text-gold-500 transition-colors">{t('nav.contact')}</Link></li>
            <li><Link to="/confidentialite" className="hover:text-gold-500 transition-colors">{t('footer.privacy')}</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="text-white uppercase tracking-widest2 text-xs mb-5 font-medium">{t('footer.contactTitle')}</div>
          <address className="text-sm not-italic space-y-3">
            <p className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-gold-500" />
              <a
                href="https://www.google.com/maps/place/La+Colongette/@-19.871282,47.0407483,797m/data=!3m1!1e3!4m9!3m8!1s0x21e50f0003dcacdf:0x4a829903e68eec3c!5m2!4m1!1i2!8m2!3d-19.871282!4d47.0433286!16s%2Fg%2F11z4s5d709?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-gold-500 focus-visible:text-gold-500"
              >
                {t('footer.address')}
              </a>
            </p>
            <p className="flex items-start gap-3">
              <Phone size={17} className="mt-0.5 shrink-0 text-gold-500" />
              <a href="tel:+261385404040" className="hover:text-gold-500 transition-colors">
                +261 38 54 040 40
              </a>
            </p>
            <div className="space-y-2">
              <p className="flex items-start gap-3">
                <Mail size={17} className="mt-0.5 shrink-0 text-gold-500" />
                <a href="mailto:reception@lacolongette.mg" className="hover:text-gold-500 transition-colors break-all">
                  reception@lacolongette.mg
                </a>
              </p>
              <p className="flex items-start gap-3">
                <Mail size={17} className="mt-0.5 shrink-0 text-gold-500" />
                <a href="mailto:contact@hotel-la-colongette.com" className="hover:text-gold-500 transition-colors break-all">
                  contact@hotel-la-colongette.com
                </a>
              </p>
            </div>
          </address>
        </div>

        {/* Newsletter */}
        <div>
          <div className="text-white uppercase tracking-widest2 text-xs mb-5 font-medium">{t('footer.newsletterTitle')}</div>
          <p className="text-sm mb-4">{t('footer.newsletterText')}</p>
          {subscribed ? (
            <p className="text-gold-400 text-sm">✓ Merci de votre inscription !</p>
          ) : (
            <form onSubmit={handleNewsletter} className="flex">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('footer.newsletterPlaceholder')}
                className="bg-white/10 border border-white/20 text-sm px-4 py-2.5 w-full focus:outline-none focus:border-gold-500 placeholder:text-white/40"
              />
              <button type="submit" disabled={subscribing} className="bg-gold-500 hover:bg-gold-600 px-4 text-white transition-colors disabled:opacity-60" aria-label={t('footer.newsletterButton')}>
                {subscribing ? '...' : '→'}
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="container-luxe flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/50">
          <span>© {new Date().getFullYear()} La Colongette Antsirabe. {t('footer.rights')}</span>
          <Link to="/confidentialite" className="hover:text-gold-400 transition-colors">{t('footer.privacy')}</Link>
        </div>
      </div>
    </footer>
  )
}
