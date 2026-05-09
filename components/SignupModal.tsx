'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X, Mail, Bell } from 'lucide-react'

interface SignupModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function SignupModal({ isOpen, onClose }: SignupModalProps) {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', interest: '' })

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden relative flex flex-col md:flex-row">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 z-10">
          <X size={20} />
        </button>

        <div className="md:w-1/2 relative h-48 md:h-auto">
          <Image
            src="https://images.unsplash.com/photo-1579154204601-01588f351e67?w=600&h=800&fit=crop"
            alt="Medical team"
            fill
            className="object-cover"
          />
        </div>

        <div className="md:w-1/2 p-8">
          {!submitted ? (
            <>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  <Bell size={20} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Stay Informed</h3>
              </div>
              <p className="text-slate-500 text-sm mb-6">
                Sign up to receive updates on hantavirus awareness, prevention tips, and public health alerts.
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-primary focus:outline-none bg-slate-50"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-primary focus:outline-none bg-slate-50"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone (optional)</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-primary focus:outline-none bg-slate-50"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Interest</label>
                  <select
                    required
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-primary focus:outline-none bg-slate-50"
                  >
                    <option value="">Select one...</option>
                    <option value="updates">General Updates</option>
                    <option value="clinical-trial">Clinical Trial Alerts</option>
                    <option value="community">Community Outreach</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-primary w-full py-3">
                  Subscribe
                </button>
                <p className="text-[11px] text-slate-400 text-center">
                  We respect your privacy. Unsubscribe anytime.
                </p>
              </form>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-4">
                <Mail size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">You are Subscribed!</h3>
              <p className="text-slate-500 text-sm mb-6">
                Thank you for signing up. We will keep you updated with the latest hantavirus information.
              </p>
              <button onClick={onClose} className="btn btn-primary px-8">
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
