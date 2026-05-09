import Image from 'next/image'
import {
  Home,
  SprayCan,
  Package,
  Tent,
  HardHat,
  Rat,
  Shield,
  AlertTriangle,
  Wind,
  Hand,
  Droplets,
  Trash2,
  CheckCircle2,
} from 'lucide-react'

const preventionSteps = [
  {
    number: '01',
    icon: Home,
    title: 'Seal Your Home',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&h=350&fit=crop',
    description:
      'Block gaps, holes, and cracks larger than 1/4 inch. Use steel wool, caulk, or wire mesh to prevent rodents from entering homes, sheds, and cabins.',
  },
  {
    number: '02',
    icon: SprayCan,
    title: 'Safe Cleanup Practices',
    image: 'https://images.unsplash.com/photo-1627905646269-7f034dcc5738?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description:
      'Never sweep or vacuum rodent droppings. Ventilate the area for 30 minutes, wear gloves, and disinfect with a bleach solution before wiping up.',
  },
  {
    number: '03',
    icon: Package,
    title: 'Proper Food Storage',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&h=350&fit=crop',
    description:
      'Store food in rodent-proof containers. Remove garbage regularly. Eliminate food sources that attract rodents to living spaces.',
  },
  {
    number: '04',
    icon: Tent,
    title: 'Campsite & Outdoor Safety',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=500&h=350&fit=crop',
    description:
      'Before occupying cabins or tents, air them out. Avoid sleeping on bare ground. Check for rodent activity before setting up camp.',
  },
  {
    number: '05',
    icon: HardHat,
    title: 'Workplace Protection',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&h=350&fit=crop',
    description:
      'Workers in forestry, farming, and construction in endemic areas should use respirators when disturbing potential rodent habitats.',
  },
  {
    number: '06',
    icon: Rat,
    title: 'Rodent Control',
    image: 'https://images.unsplash.com/photo-1624116518496-993146f67f4a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmF0fGVufDB8fDB8fHww',
    description:
      'Use traps as necessary. If using poison, follow safety instructions carefully. Keep pets away from rodent control measures.',
  },
]

const cleanupSteps = [
  {
    step: 1,
    title: 'Ventilate',
    icon: Wind,
    text: 'Open windows and doors and leave the area for at least 30 minutes before cleaning.',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=300&h=200&fit=crop',
  },
  {
    step: 2,
    title: 'Protect Yourself',
    icon: Hand,
    text: 'Wear rubber or latex gloves. Consider a respirator (N95 or better) for heavy infestations.',
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=300&h=200&fit=crop',
  },
  {
    step: 3,
    title: 'Disinfect',
    icon: Droplets,
    text: 'Spray droppings, nests, and dead rodents with a bleach solution (1 part bleach to 10 parts water) and let soak for 5 minutes.',
    image: 'https://plus.unsplash.com/premium_photo-1661663511454-752f38fe6f60?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    step: 4,
    title: 'Wipe Up',
    icon: CheckCircle2,
    text: 'Use paper towels or disposable cloths. Place waste in a sealed plastic bag, then in a second bag.',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=300&h=200&fit=crop',
  },
  {
    step: 5,
    title: 'Dispose Safely',
    icon: Trash2,
    text: 'Dispose of bags in a covered outdoor trash can. Wash gloves and hands thoroughly with soap and water.',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=300&h=200&fit=crop',
  },
]

export const metadata = {
  title: 'Prevention | HantaAware',
  description:
    'Learn how to prevent hantavirus infection with evidence-based guidelines on home sealing, safe cleanup, food storage, outdoor safety, and rodent control.',
}

export default function PreventionPage() {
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
                <Shield size={14} />
                Stay Safe
              </div>
              <h1 className="text-heading-1 text-dark-900 mb-6">
                Prevention <span className="text-gradient">Guidelines</span>
              </h1>
              <p className="text-body-lg text-dark-500 max-w-xl leading-relaxed">
                The best protection against hantavirus is avoiding contact with rodents and their environments. Follow these evidence-based recommendations.
              </p>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-soft-xl img-glow">
                <Image
                  src="https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=700&h=500&fit=crop"
                  alt="Prevention and safety"
                  width={700}
                  height={500}
                  className="object-cover w-full h-[420px]"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-soft-xl border border-dark-100/50 max-w-[220px]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600">
                    <Shield size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-dark-900 text-sm">Prevention First</p>
                    <p className="text-xs text-dark-400">Your best defense</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== PREVENTION STEPS ========== */}
      <section className="py-24 bg-dark-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-tag">
              <Shield size={14} />
              Key Measures
            </span>
            <h2 className="text-heading-1 text-dark-900 mt-4">Six Essential Prevention Steps</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {preventionSteps.map((step) => (
              <div
                key={step.number}
                className="card group overflow-hidden"
              >
                <div className="relative h-52 mb-6 overflow-hidden rounded-2xl -mx-8 -mt-8">
                  <Image
                    src={step.image}
                    alt={step.title}
                    width={500}
                    height={350}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/40 to-transparent" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-1.5">
                    <span className="text-lg font-bold text-primary-600">{step.number}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600">
                    <step.icon size={20} />
                  </div>
                  <h3 className="text-heading-4 text-dark-900">{step.title}</h3>
                </div>
                <p className="text-body-sm text-dark-500 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CLEANUP PROTOCOL ========== */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dark-200 to-transparent" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-tag">
              <AlertTriangle size={14} />
              Critical Protocol
            </span>
            <h2 className="text-heading-1 text-dark-900 mt-4">Detailed Cleanup Protocol</h2>
            <p className="text-body text-dark-500 mt-4">
              Follow these steps carefully when cleaning areas with potential rodent contamination.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cleanupSteps.map((item) => (
              <div
                key={item.step}
                className="card group"
              >
                <div className="relative h-44 mb-6 overflow-hidden rounded-2xl -mx-8 -mt-8">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={400}
                    height={280}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/40 to-transparent" />
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center text-primary-700 font-bold shadow-sm">
                    {item.step}
                  </div>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600">
                    <item.icon size={20} />
                  </div>
                  <h4 className="text-heading-4 text-dark-900">{item.title}</h4>
                </div>
                <p className="text-body-sm text-dark-500">{item.text}</p>
              </div>
            ))}

            {/* Warning card */}
            <div className="bg-accent/5 border border-accent/15 rounded-3xl p-8 flex flex-col justify-center">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-4">
                <AlertTriangle size={24} />
              </div>
              <h4 className="text-heading-4 text-accent mb-3">Warning</h4>
              <p className="text-body-sm text-accent-light/80 leading-relaxed">
                Never sweep or vacuum rodent droppings, nests, or dead rodents. This can release virus particles into the air and increase infection risk significantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== GALLERY ========== */}
      <section className="py-24 bg-dark-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-tag">Visual Reference</span>
            <h2 className="text-heading-1 text-dark-900 mt-4">Prevention in Action</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop', alt: 'Home safety' },
              { src: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&h=300&fit=crop', alt: 'Outdoor camping' },
              { src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop', alt: 'Construction safety' },
              { src: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop', alt: 'Food storage' },
              { src: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop', alt: 'Home sealing' },
              { src: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&h=300&fit=crop', alt: 'Medical protection' },
              { src: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=300&fit=crop', alt: 'Rodent control' },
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
