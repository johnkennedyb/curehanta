'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X, CreditCard, Heart, CheckCircle2 } from 'lucide-react'

interface DonationModalProps {
  isOpen: boolean
  onClose: () => void
}

const donationAmounts = [2500, 5000, 10000, 25000, 50000]

export default function DonationModal({ isOpen, onClose }: DonationModalProps) {
  const [submitted, setSubmitted] = useState(false)
  const [amount, setAmount] = useState<number | null>(null)
  const [customAmount, setCustomAmount] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const finalAmount = amount || Number(customAmount) || 0

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden relative flex flex-col md:flex-row max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 z-10">
          <X size={20} />
        </button>

        <div className="md:w-2/5 relative h-48 md:h-auto flex items-center justify-center overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=600&fit=crop"
            alt="Medical laboratory"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 to-primary-800/80" />
          <div className="relative z-10 text-white text-center p-6">
            <Heart size={48} className="mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Support the Mission</h3>
            <p className="text-sm text-white/80">
              100% of proceeds fund hantavirus awareness and public health education.
            </p>
          </div>
        </div>

        <div className="md:w-3/5 p-8">
          {!submitted ? (
            <>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  <CreditCard size={20} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Buy your Vaccine Now </h3>
              </div>
              <p className="text-slate-500 text-sm mb-4">
                Your payment directly supports hantavirus awareness and public health education. All transactions are secure and tax-deductible where applicable.
              </p>

              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">Select Amount (USD)</label>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  {donationAmounts.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setAmount(amt)
                        setCustomAmount('')
                      }}
                      className={`py-2 px-3 rounded-lg border text-sm font-medium transition-all ${amount === amt
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-slate-200 hover:border-primary/50'
                        }`}
                    >
                      ${amt}
                    </button>
                  ))}
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                  <input
                    type="number"
                    placeholder="Custom amount"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value)
                      setAmount(null)
                    }}
                    className="w-full pl-8 pr-4 py-2.5 rounded-lg border border-slate-200 focus:border-primary focus:outline-none bg-slate-50"
                  />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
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
                  <label className="block text-sm font-medium text-slate-700 mb-1">Card Number</label>
                  <input
                    type="text"
                    required
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-primary focus:outline-none bg-slate-50"
                    placeholder="0000 0000 0000 0000"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Expiry</label>
                    <input
                      type="text"
                      required
                      value={formData.expiry}
                      onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-primary focus:outline-none bg-slate-50"
                      placeholder="MM/YY"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">CVV</label>
                    <input
                      type="text"
                      required
                      value={formData.cvv}
                      onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-primary focus:outline-none bg-slate-50"
                      placeholder="123"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="btn btn-primary w-full py-3 mt-2"
                  disabled={finalAmount <= 0}
                >
                  Contribute ${finalAmount > 0 ? finalAmount : '0'}
                </button>
                <p className="text-[11px] text-slate-400 text-center">
                  Secure payment processing. For educational fundraising purposes supporting hantavirus awareness.
                </p>
              </form>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-4">
                <CheckCircle2 size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Thank You!</h3>
              <p className="text-slate-500 text-sm mb-2">
                Your contribution of ${finalAmount} will help advance hantavirus awareness and education.
              </p>
              <p className="text-slate-400 text-xs mb-6">
                A receipt has been sent to your email.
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
