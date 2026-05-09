'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Phone, Mail, MapPin, Clock, Send, Bell, MessageSquare, Users, Headphones, HeartPulse } from 'lucide-react'
import SignupModal from '@/components/SignupModal'

export default function ContactPage() {
  const [signupOpen, setSignupOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const contactMethods = [
    {
      icon: Phone,
      title: 'Hotline',
      value: '+1 (312) 555-0199',
      note: 'Available 24/7 for urgent inquiries',
      href: 'tel:+13125550199',
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'info@hantaaware.org',
      note: 'For collaboration inquiries',
      href: 'mailto:info@hantaaware.org',
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Chicago, Illinois',
      note: 'Serving communities globally',
    },
    {
      icon: Clock,
      title: 'Response Time',
      value: '1-2 business days',
      note: 'For non-emergency inquiries',
    },
  ]

  return (
    <>
      {/* ========== HERO ========== */}
      <section className="relative py-24 md:py-32 bg-mesh overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-200/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm border border-primary-100 rounded-full text-xs font-semibold uppercase tracking-widest text-primary-700 mb-8 shadow-soft">
                <MessageSquare size={14} />
                Reach Out
              </div>
              <h1 className="text-heading-1 text-dark-900 mb-6">
                Contact & <span className="text-gradient">Sign Up</span>
              </h1>
              <p className="text-body-lg text-dark-500 max-w-xl leading-relaxed">
                Whether you are a clinician, patient advocate, or community member — we want to hear from you.
              </p>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-soft-xl img-glow">
                <Image
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=700&h=500&fit=crop"
                  alt="Contact and collaboration"
                  width={700}
                  height={500}
                  className="object-cover w-full h-[420px]"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-soft-xl border border-dark-100/50 max-w-[220px]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600">
                    <Users size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-dark-900 text-sm">Join Us</p>
                    <p className="text-xs text-dark-400">Collaborate today</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CONTACT SECTION ========== */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dark-200 to-transparent" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-heading-3 text-dark-900 mb-2">Get in Touch</h2>
                <p className="text-body text-dark-500">
                  Use the form or reach us directly. For medical emergencies, call your local emergency services.
                </p>
              </div>

              <div className="space-y-4">
                {contactMethods.map((method) => (
                  <a
                    key={method.title}
                    href={method.href}
                    className="flex items-start gap-4 p-4 rounded-2xl hover:bg-dark-50 transition-colors duration-300 group"
                  >
                    <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 flex-shrink-0 group-hover:bg-primary-100 transition-colors">
                      <method.icon size={22} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-dark-900 text-sm">{method.title}</h4>
                      <p className="text-dark-700 text-sm font-medium">{method.value}</p>
                      <p className="text-caption text-dark-400 mt-0.5">{method.note}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="relative rounded-3xl overflow-hidden shadow-soft-lg">
                <Image
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop"
                  alt="Team collaboration"
                  width={500}
                  height={350}
                  className="object-cover w-full h-56"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/40 to-transparent" />
              </div>

              {/* <div className="bg-dark-900 rounded-3xl p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-800/20 rounded-full blur-[60px] pointer-events-none" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary-800/40 rounded-xl flex items-center justify-center text-primary-300 border border-primary-700/30">
                      <Bell size={20} />
                    </div>
                    <h4 className="font-semibold">Stay Updated</h4>
                  </div>
                  <p className="text-dark-400 text-sm mb-6 leading-relaxed">
                    Sign up to receive alerts on outbreaks, medical breakthroughs, and clinical trial opportunities.
                  </p>
                  <button
                    onClick={() => setSignupOpen(true)}
                    className="w-full py-3 px-4 bg-white text-dark-900 font-semibold text-sm rounded-xl hover:bg-primary-50 transition-all duration-300"
                  >
                    Sign Up for Alerts
                  </button>
                </div>
              </div> */}
            </div>

            {/* Form */}
            {/* <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl p-8 border border-dark-100/60 shadow-soft-xl">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-dark-700 mb-2">Full Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-dark-100 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 focus:outline-none bg-dark-50/50 transition-all"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-dark-700 mb-2">Email Address</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-dark-100 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 focus:outline-none bg-dark-50/50 transition-all"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-dark-700 mb-2">Phone (optional)</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-dark-100 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 focus:outline-none bg-dark-50/50 transition-all"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-dark-700 mb-2">Area of Interest</label>
                        <select
                          required
                          value={formData.interest}
                          onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-dark-100 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 focus:outline-none bg-dark-50/50 transition-all"
                        >
                          <option value="">Select one...</option>
                          <option value="clinical-trial">Clinical Trial Participation</option>
                          <option value="community-outreach">Community Outreach</option>
                          <option value="media">Media Inquiry</option>
                          <option value="general">General Information</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-dark-700 mb-2">Message</label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-dark-100 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 focus:outline-none bg-dark-50/50 resize-none transition-all"
                        placeholder="Tell us about your interest..."
                      />
                    </div>

                    <button type="submit" className="btn btn-primary w-full py-4">
                      <Send size={18} className="mr-2" /> Send Message
                    </button>

                    <p className="text-xs text-dark-400 text-center leading-relaxed">
                      This is an informational outreach form. We are not a medical provider. For emergencies, call your local emergency services or our hotline.
                    </p>
                  </form>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mx-auto mb-6 shadow-soft">
                      <HeartPulse size={40} />
                    </div>
                    <h3 className="text-2xl font-bold text-dark-900 mb-2">Message Sent!</h3>
                    <p className="text-dark-500 mb-8 max-w-md mx-auto">
                      Thank you for reaching out. We will respond within 1-2 business days.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false)
                        setFormData({ name: '', email: '', phone: '', interest: '', message: '' })
                      }}
                      className="btn btn-secondary py-3 px-8"
                    >
                      Send Another Message
                    </button>
                  </div>
                )}
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* <SignupModal isOpen={signupOpen} onClose={() => setSignupOpen(false)} /> */}
    </>
  )
}
