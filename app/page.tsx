'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import SignupModal from '@/components/SignupModal'
import DonationModal from '@/components/DonationModal'
import {
  Shield,
  AlertTriangle,
  MousePointerClick,
  HeartPulse,
  Microscope,
  ArrowRight,
  Bell,
  Phone,
  CreditCard,
  ChevronRight,
  Activity,
  Globe,
  Zap,
} from 'lucide-react'

export default function Home() {
  const [signupOpen, setSignupOpen] = useState(false)
  const [donationOpen, setDonationOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <>
      {/* ========== IMMERSIVE HERO ========== */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-mesh noise">
        {/* Animated background shapes */}
        <div className="absolute top-20 right-20 w-[600px] h-[600px] bg-primary-200/30 rounded-full blur-[100px] animate-float-slow pointer-events-none" />
        <div className="absolute bottom-20 left-10 w-[400px] h-[400px] bg-teal-200/20 rounded-full blur-[80px] animate-float pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-100/20 rounded-full blur-[120px] pointer-events-none" />

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text */}
            <div className={`max-w-2xl transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm border border-primary-100 rounded-full text-xs font-semibold uppercase tracking-widest text-primary-700 mb-8 shadow-soft">
                <Activity size={14} />
                Public Health Initiative
              </div>

              <h1 className="text-display-2 lg:text-display-1 text-dark-900 mb-8">
                Protecting Communities Through{' '}
                <span className="text-gradient">Awareness</span> &{' '}
                <span className="text-gradient">Prevention</span>
              </h1>

              <p className="text-body-lg text-dark-500 mb-10 max-w-xl leading-relaxed">
                Hantavirus is a serious public health concern. Our mission is to educate communities, promote prevention, and advocate for effective treatments and vaccines.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <button
                  onClick={() => setDonationOpen(true)}
                  className="inline-flex items-center gap-2 bg-primary text-white-700 font-semibold px-8 py-3.5 rounded-xl hover:bg-primary-50 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 flex-shrink-0"
                >
                  <CreditCard size={18} />
                  Buy Vaccine
                </button>
                <Link href="/" className="btn btn-secondary py-4 px-8 text-sm">
                  <Microscope size={18} className="mr-2" />
                  Learn More
                </Link>
              </div>

              <div className="flex items-center gap-6 text-sm text-dark-400">
                <a href="tel:+13125550199" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center">
                    <Phone size={14} />
                  </div>
                  +1 (312) 555-0199
                </a>
                <button
                  onClick={() => setSignupOpen(true)}
                  className="inline-flex items-center gap-2 text-dark-500 hover:text-primary-600 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-dark-50 flex items-center justify-center">
                    <Bell size={14} />
                  </div>
                  Get Alerts
                </button>
              </div>
            </div>

            {/* Right: Hero Image with floating card */}
            <div className={`relative transition-all duration-1000 delay-300 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="relative rounded-3xl overflow-hidden shadow-soft-xl img-glow">
                <Image
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop"
                  alt="Medical laboratory"
                  width={800}
                  height={600}
                  className="object-cover w-full h-[500px]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/20 to-transparent" />
              </div>

              {/* Floating stat card */}
              <div className="absolute -bottom-8 -left-8 bg-white/90 backdrop-blur-xl rounded-2xl p-5 shadow-soft-xl border border-white/60 max-w-[240px]">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600">
                    <HeartPulse size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-dark-900 text-sm">24/7 Support</p>
                    <p className="text-xs text-dark-400">Always available</p>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-white/90 backdrop-blur-xl rounded-2xl px-4 py-3 shadow-soft border border-white/60">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-semibold text-dark-700">Global Initiative</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-dark-400 animate-bounce">
          <span className="text-xs font-medium uppercase tracking-wider">Scroll</span>
          <div className="w-6 h-10 border-2 border-dark-300 rounded-full flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-dark-400 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* ========== FLOATING STATS BAR ========== */}
      <section className="relative -mt-16 z-10 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl shadow-soft-xl border border-dark-100/50 p-2">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-dark-100">
              <div className="p-8 text-center group hover:bg-primary-50/50 rounded-2xl transition-colors duration-300">
                <div className="text-4xl font-bold text-gradient mb-2">36%</div>
                <div className="text-body-sm text-dark-500">Case Fatality Rate for HPS</div>
                <div className="text-caption text-dark-400 mt-1">in the Americas</div>
              </div>
              <div className="p-8 text-center group hover:bg-primary-50/50 rounded-2xl transition-colors duration-300">
                <div className="text-4xl font-bold text-gradient-accent mb-2">No</div>
                <div className="text-body-sm text-dark-500">Approved Human Vaccine</div>
                <div className="text-caption text-dark-400 mt-1">in the U.S. or Europe</div>
              </div>
              <div className="p-8 text-center group hover:bg-primary-50/50 rounded-2xl transition-colors duration-300">
                <div className="text-4xl font-bold text-gradient mb-2">
                  <Globe size={36} className="inline text-primary-600" />
                </div>
                <div className="text-body-sm text-dark-500">Global Health Efforts</div>
                <div className="text-caption text-dark-400 mt-1">Underway worldwide</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FUNDING BANNER ========== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-600 via-primary-700 to-teal-700 shadow-glow-lg">
            <div className="absolute inset-0 bg-mesh-dark opacity-30" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl" />

            <div className="relative px-8 py-10 md:px-12 md:py-12 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white border border-white/20 flex-shrink-0">
                  <Microscope size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Fund Vaccine Development</h3>
                  <p className="text-primary-100 text-sm max-w-md">Your contribution accelerates the development of hantavirus vaccines and treatments worldwide.</p>
                </div>
              </div>
              <button
                onClick={() => setDonationOpen(true)}
                className="inline-flex items-center gap-2 bg-white text-primary-700 font-semibold px-8 py-3.5 rounded-xl hover:bg-primary-50 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 flex-shrink-0"
              >
                <CreditCard size={18} />
                Buy Vaccine
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========== WHAT IS HANTAVIRUS ========== */}
      <section className="py-24 bg-dark-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-tag">
              <Zap size={14} />
              Understanding the Threat
            </span>
            <h2 className="text-heading-1 text-dark-900 mb-4">What is Hantavirus?</h2>
            <p className="text-body text-dark-500">
              Hantaviruses are a family of viruses spread mainly by rodents. They can cause two distinct serious illnesses in humans.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="card group">
              <div className="relative h-52 mb-6 overflow-hidden rounded-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&h=350&fit=crop"
                  alt="Medical respiratory care"
                  width={500}
                  height={350}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/40 to-transparent" />
              </div>
              <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 mb-5 border-4 border-white shadow-soft -mt-12 relative z-10">
                <HeartPulse size={28} />
              </div>
              <h3 className="text-heading-4 text-dark-900 mb-3">Hantavirus Pulmonary Syndrome</h3>
              <p className="text-body-sm text-dark-500 leading-relaxed">
                A severe respiratory disease primarily found in the Americas. It progresses rapidly from flu-like symptoms to severe lung failure. The primary carrier in North America is the deer mouse.
              </p>
            </div>

            {/* Card 2 */}
            <div className="card group">
              <div className="relative h-52 mb-6 overflow-hidden rounded-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500&h=350&fit=crop"
                  alt="Medical laboratory"
                  width={500}
                  height={350}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/40 to-transparent" />
              </div>
              <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-5 border-4 border-white shadow-soft -mt-12 relative z-10">
                <AlertTriangle size={28} />
              </div>
              <h3 className="text-heading-4 text-dark-900 mb-3">Hemorrhagic Fever with Renal Syndrome</h3>
              <p className="text-body-sm text-dark-500 leading-relaxed">
                Primarily found in Europe and Asia, characterized by fever, kidney dysfunction, and bleeding. Mortality rates vary by virus type from &lt;1% to 15%.
              </p>
            </div>

            {/* Card 3 */}
            <div className="card group">
              <div className="relative h-52 mb-6 overflow-hidden rounded-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1624116518496-993146f67f4a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmF0fGVufDB8fDB8fHww"
                  alt="Rodent in natural habitat"
                  width={500}
                  height={350}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/40 to-transparent" />
              </div>
              <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 mb-5 border-4 border-white shadow-soft -mt-12 relative z-10">
                <MousePointerClick size={28} />
              </div>
              <h3 className="text-heading-4 text-dark-900 mb-3">Transmission Facts</h3>
              <p className="text-body-sm text-dark-500 leading-relaxed">
                People become infected through contact with infected rodent urine, droppings, or saliva. It is <strong>not</strong> known to spread from person to person in the Americas, with rare exceptions in Argentina and Chile.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== WHY WE EXIST ========== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="rounded-3xl overflow-hidden shadow-soft-xl img-glow">
                <Image
                  src="https://images.unsplash.com/photo-1579154204601-01588f351e67?w=700&h=550&fit=crop"
                  alt="Healthcare team collaboration"
                  width={700}
                  height={550}
                  className="object-cover w-full h-[480px]"
                />
              </div>

              {/* Trust floating card */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-soft-xl border border-dark-100/50 max-w-[260px]">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                    <Shield size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-dark-900 text-sm">Trusted Source</p>
                    <p className="text-xs text-dark-400">Evidence-based information</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="section-tag">Why We Exist</span>
              <h2 className="text-heading-1 text-dark-900 mb-6">
                Independent. Science-First. <span className="text-gradient">Community-Driven.</span>
              </h2>
              <p className="text-body text-dark-500 mb-6 leading-relaxed">
                We are an independent public health information initiative. We collaborate with clinicians, scientists, and public health agencies to disseminate accurate, up-to-date information about hantavirus.
              </p>


              <ul className="space-y-4">
                {[
                  'Fact-checked, medically reviewed content',
                  'Links to official CDC, WHO, and NIH resources',
                  'Open channels for collaboration',
                  'Community sign-up for alerts and clinical trials',
                ].map((item, i) => (
                  <li key={item} className="flex items-center gap-4 text-dark-700 group">
                    <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center text-primary-600 flex-shrink-0 group-hover:bg-primary-100 transition-colors">
                      <Shield size={16} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FINAL CTA ========== */}
      <section className="py-24 relative overflow-hidden bg-mesh">
        <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-200/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm border border-primary-100 rounded-full text-xs font-semibold uppercase tracking-widest text-primary-700 mb-8 shadow-soft">
            <HeartPulse size={14} />
            Every Action Counts
          </div>
          <h2 className="text-heading-1 md:text-display-3 text-dark-900 mb-6">
            Join the Fight Against <span className="text-gradient">Hantavirus</span>
          </h2>
          <p className="text-body-lg text-dark-500 mb-10 max-w-2xl mx-auto">
            Whether you are a clinician, patient advocate, or community member — your involvement makes a difference. Together, we can save lives.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn btn-primary py-4 px-10 text-sm">
              Get Involved
              <ArrowRight size={18} className="ml-2" />
            </Link>
            <button
              onClick={() => setDonationOpen(true)}
              className="btn btn-secondary py-4 px-10 text-sm"
            >
              <CreditCard size={18} className="mr-2" />
              Support Awareness
            </button>
          </div>
        </div>
      </section>

      <SignupModal isOpen={signupOpen} onClose={() => setSignupOpen(false)} />
      <DonationModal isOpen={donationOpen} onClose={() => setDonationOpen(false)} />
    </>
  )
}
