import Link from 'next/link'
import { Shield, ExternalLink, Heart, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative bg-dark-950 text-dark-400 overflow-hidden">
      {/* Top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent" />

      {/* Background glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-800/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 bg-primary-600/20 rounded-xl flex items-center justify-center text-primary-400 border border-primary-500/20">
                <Shield size={22} className="transition-transform duration-300 group-hover:scale-110" />
              </div>
              <span className="font-bold text-xl text-white tracking-tight">
                Hanta<span className="text-primary-400">Aware</span>
              </span>
            </Link>
            <p className="text-dark-400 text-sm leading-relaxed max-w-sm">
              A global public health initiative dedicated to hantavirus education, prevention, and community health.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="tel:+13125550199"
                className="w-10 h-10 rounded-xl bg-dark-800/50 border border-dark-700/50 flex items-center justify-center text-dark-400 hover:text-white hover:bg-primary-600/20 hover:border-primary-500/30 transition-all duration-300"
              >
                <Phone size={16} />
              </a>
              <a
                href="mailto:info@hantaaware.org"
                className="w-10 h-10 rounded-xl bg-dark-800/50 border border-dark-700/50 flex items-center justify-center text-dark-400 hover:text-white hover:bg-primary-600/20 hover:border-primary-500/30 transition-all duration-300"
              >
                <Mail size={16} />
              </a>
              <div className="w-10 h-10 rounded-xl bg-dark-800/50 border border-dark-700/50 flex items-center justify-center text-dark-400 hover:text-white hover:bg-primary-600/20 hover:border-primary-500/30 transition-all duration-300">
                <MapPin size={16} />
              </div>
            </div>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">Navigation</h4>
            <ul className="space-y-3 text-sm">
              {[
                { href: '/', label: 'Home' },
                { href: '/prevention', label: 'Prevention' },
                { href: '/symptoms', label: 'Symptoms' },
                { href: '/news', label: 'News & Updates' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-dark-400 hover:text-white transition-colors duration-300 inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-primary-400 transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">Official Resources</h4>
            <ul className="space-y-3 text-sm">
              {[
                { href: 'https://www.cdc.gov/hantavirus/', label: 'CDC Hantavirus' },
                { href: 'https://www.who.int/news-room/fact-sheets/detail/hantavirus', label: 'WHO Fact Sheet' },
                { href: 'https://www.nih.gov/', label: 'NIH' },
                { href: 'https://clinicaltrials.gov/', label: 'ClinicalTrials.gov' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark-400 hover:text-white transition-colors duration-300 inline-flex items-center gap-1.5 group"
                  >
                    {link.label}
                    <ExternalLink size={12} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Emergency */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">Emergency</h4>
            <div className="bg-dark-800/30 border border-dark-700/30 rounded-2xl p-5 space-y-4">
              <div>
                <p className="text-xs text-dark-500 mb-1">24/7 Hotline</p>
                <a href="tel:+13125550199" className="text-white font-semibold text-lg hover:text-primary-400 transition-colors">
                  +1 (312) 555-0199
                </a>
              </div>
              <div className="h-px bg-dark-700/50" />
              <p className="text-xs text-dark-500 leading-relaxed">
                If you suspect hantavirus infection after rodent exposure, seek emergency care immediately.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors"
              >
                <Heart size={14} />
                Sign Up for Alerts
              </Link>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-dark-700/50 to-transparent mb-8" />

        {/* Disclaimer & Copyright */}
        <div className="space-y-6">


          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-dark-500">
            <p>
              &copy; {new Date().getFullYear()} HantaAware Initiative. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                All systems operational
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
