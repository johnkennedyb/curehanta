import Link from 'next/link'
import Image from 'next/image'
import { AlertTriangle, Check, ArrowRight, Activity, Clock, HeartPulse } from 'lucide-react'

export const metadata = {
  title: 'Symptoms | HantaAware',
  description:
    'Recognize hantavirus symptoms early. Learn the timeline from fever and muscle aches to severe respiratory distress. Seek emergency care immediately.',
}

const symptomsList = [
  'Fever and muscle aches (especially thighs, hips, back, and shoulders)',
  'Fatigue and dizziness',
  'Headaches, chills, nausea, vomiting, diarrhea, or abdominal pain',
  'Late symptom: Shortness of breath as lungs fill with fluid',
]

const timeline = [
  { day: 'Day 1-5', text: 'Fatigue, fever, muscle aches', alert: false },
  { day: 'Day 5-7', text: 'Cough, shortness of breath begin', alert: false },
  { day: 'Day 7+', text: 'Severe respiratory distress — ICU care needed', alert: true },
]

export default function SymptomsPage() {
  return (
    <>
      {/* ========== HERO ========== */}
      <section className="relative py-24 md:py-32 bg-dark-900 overflow-hidden">
        <div className="absolute inset-0 bg-mesh-dark opacity-50" />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary-800/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-800/30 border border-primary-700/30 rounded-full text-xs font-semibold uppercase tracking-widest text-primary-300 mb-8">
                <Activity size={14} />
                Early Detection Saves Lives
              </div>
              <h1 className="text-heading-1 text-white mb-6">
                Recognize the <span className="text-primary-400">Symptoms</span>
              </h1>
              <p className="text-body-lg text-dark-300 max-w-xl leading-relaxed">
                Early symptoms of Hantavirus Pulmonary Syndrome are similar to influenza. If you have been exposed to rodents and develop these symptoms, seek medical care immediately.
              </p>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-glow-lg border border-dark-700/50">
                <Image
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&h=500&fit=crop"
                  alt="Medical examination"
                  width={700}
                  height={500}
                  className="object-cover w-full h-[420px]"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-soft-xl border border-dark-100/50 max-w-[220px]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent">
                    <HeartPulse size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-dark-900 text-sm">Monitor Signs</p>
                    <p className="text-xs text-dark-400">Act within 24-48h</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== COMMON SYMPTOMS ========== */}
      <section className="py-24 bg-dark-900 relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dark-700 to-transparent" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-tag bg-dark-800/50 border-dark-700/50 text-dark-300">
                <Clock size={14} />
                Critical Window
              </span>
              <h2 className="text-heading-2 text-white mb-8 mt-6">Common Symptoms</h2>

              <ul className="space-y-5 mb-10">
                {symptomsList.map((symptom) => (
                  <li key={symptom} className="flex items-start gap-4 text-dark-300 group">
                    <div className="w-7 h-7 bg-primary-600/20 border border-primary-500/30 text-primary-400 rounded-lg flex items-center justify-center text-xs flex-shrink-0 mt-0.5 group-hover:bg-primary-600/30 transition-colors">
                      <Check size={14} />
                    </div>
                    <span dangerouslySetInnerHTML={{ __html: symptom }} />
                  </li>
                ))}
              </ul>

              <div className="bg-accent/5 border border-accent/20 rounded-2xl p-6">
                <p className="text-accent-light/90 text-sm leading-relaxed">
                  <strong className="text-accent-light">Critical:</strong> The transition from early symptoms to severe respiratory distress can happen within hours. If you suspect exposure, seek emergency care immediately and inform the physician about rodent contact.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-glow-lg border border-dark-700/50">
                <Image
                  src="https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=700&h=550&fit=crop"
                  alt="Symptom visualization"
                  width={700}
                  height={550}
                  className="object-cover w-full h-[480px]"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-soft-xl border border-dark-100/50 max-w-[220px]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent">
                    <AlertTriangle size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-dark-900 text-sm">Act Fast</p>
                    <p className="text-xs text-dark-400">Time is critical</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== TIMELINE ========== */}
      <section className="py-24 bg-dark-950 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-900/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-tag bg-dark-800/50 border-dark-700/50 text-dark-300">
              <Clock size={14} />
              Disease Progression
            </span>
            <h2 className="text-heading-2 text-white mt-6">Typical Progression Timeline</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {timeline.map((item, i) => (
              <div key={item.day} className="relative">
                {/* Connector line */}
                {i < timeline.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-gradient-to-r from-dark-700 to-transparent" />
                )}
                <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-3xl p-6 hover:border-primary-500/20 transition-colors duration-300">
                  <div className="relative h-40 mb-6 overflow-hidden rounded-2xl">
                    <Image
                      src={[
                        'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=280&fit=crop',
                        'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=280&fit=crop',
                        'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=280&fit=crop',
                      ][i]}
                      alt={item.text}
                      width={400}
                      height={280}
                      className="object-cover w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900/50 to-transparent" />
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold ${item.alert
                        ? 'bg-accent/10 text-accent border border-accent/20'
                        : 'bg-primary-600/10 text-primary-400 border border-primary-500/20'
                      }`}>
                      {item.alert ? <AlertTriangle size={18} /> : <Clock size={18} />}
                    </div>
                    <span className={`text-xl font-bold ${item.alert ? 'text-accent' : 'text-primary-400'}`}>
                      {item.day}
                    </span>
                  </div>
                  <p className="text-dark-400 text-sm leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== EMERGENCY CTA ========== */}
      <section className="py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mx-auto mb-8">
            <AlertTriangle size={32} />
          </div>
          <h2 className="text-heading-2 text-dark-900 mb-4">When to Seek Emergency Care</h2>
          <p className="text-body text-dark-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            If you have been in an area with rodent activity and develop flu-like symptoms followed by shortness of breath, go to the emergency room immediately. Tell the medical staff about your rodent exposure.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+13125550199"
              className="btn btn-primary py-4 px-8"
            >
              Call Hotline: +1 (312) 555-0199
            </a>
            <Link href="/contact" className="btn btn-secondary py-4 px-8">
              Contact Us <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========== GALLERY ========== */}
      <section className="py-24 bg-dark-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-tag">Visual Reference</span>
            <h2 className="text-heading-1 text-dark-900 mt-4">Understanding the Symptoms</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop', alt: 'Medical examination' },
              { src: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=400&h=300&fit=crop', alt: 'Patient care' },
              { src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop', alt: 'Respiratory care' },
              { src: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=300&fit=crop', alt: 'Emergency care' },
              { src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop', alt: 'Hospital treatment' },
              { src: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=400&h=300&fit=crop', alt: 'Medical equipment' },
              { src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&h=300&fit=crop', alt: 'Laboratory testing' },
              { src: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=400&h=300&fit=crop', alt: 'Healthcare team' },
            ].map((img, i) => (
              <div key={i} className="group relative rounded-2xl overflow-hidden shadow-soft hover:shadow-soft-lg transition-all duration-500 hover:-translate-y-1">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={400}
                  height={300}
                  className="object-cover w-full h-48 transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
