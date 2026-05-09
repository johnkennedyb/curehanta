'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Shield, Heart } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/prevention', label: 'Prevention' },
  { href: '/symptoms', label: 'Symptoms' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
        ? 'bg-white/80 backdrop-blur-xl shadow-soft-lg border-b border-dark-100/50'
        : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${scrolled ? 'bg-primary-600 text-white' : 'bg-white/20 backdrop-blur-sm text-primary-700'
              }`}>
              <Shield size={22} className="transition-transform duration-300 group-hover:scale-110" />
            </div>
            <span className={`font-bold text-lg tracking-tight transition-colors duration-300 ${scrolled ? 'text-dark-900' : 'text-dark-900'
              }`}>
              Hanta<span className="text-primary-600">Aware</span>
            </span>
          </Link>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2.5 rounded-xl bg-dark-100/50 hover:bg-dark-100 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
          >
            {open ? <X size={22} className="text-dark-700" /> : <Menu size={22} className="text-dark-700" />}
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${pathname === link.href
                  ? 'text-primary-700 bg-primary-50'
                  : 'text-dark-500 hover:text-dark-900 hover:bg-dark-50'
                  }`}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary-500" />
                )}
              </Link>
            ))}
            <div className="w-px h-6 bg-dark-200 mx-2" />
            <Link
              href="/contact"
              className="btn btn-primary text-sm py-2.5 px-5 ml-2"
            >
              <Heart size={16} className="mr-1.5" />
              Get Involved
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-spring ${open ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className="bg-white/95 backdrop-blur-xl border-b border-dark-100/50 mx-4 mb-4 rounded-2xl shadow-soft-xl overflow-hidden">
          <div className="p-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${pathname === link.href
                  ? 'text-primary-700 bg-primary-50'
                  : 'text-dark-600 hover:bg-dark-50 hover:text-dark-900'
                  }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 px-4">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="btn btn-primary w-full py-3"
              >
                <Heart size={16} className="mr-2" />
                Get Involved
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
