import Link from 'next/link'
import Image from 'next/image'
import { Calendar, ArrowRight, Tag, Newspaper, Radio, Bell } from 'lucide-react'

export const metadata = {
  title: 'News & Updates | HantaAware',
  description:
    'Latest hantavirus news, outbreak alerts, and public health announcements from around the world.',
}

const newsItems = [
  {
    date: 'May 7, 2026',
    tag: 'Surveillance',
    title: 'Midwest Rodent Activity Surge Triggers Prevention Advisory',
    image: 'https://images.unsplash.com/photo-1624116518496-993146f67f4a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmF0fGVufDB8fDB8fHww',
    summary:
      'Public health agencies in Illinois, Wisconsin, and Minnesota report elevated deer mouse populations following a mild winter. Residents in rural and semi-rural areas are advised to review prevention protocols.',
    link: '/prevention',
  },
  {
    date: 'April 8, 2026',
    tag: 'Outreach',
    title: 'Community Cleanup Initiative Launches in Chicago Area',
    image: 'https://plus.unsplash.com/premium_photo-1663025409161-6ebabbf441b9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDd8fHxlbnwwfHx8fHw%3D',
    summary:
      'Local public health volunteers are distributing educational materials and PPE kits for safe rodent-dropping cleanup in endemic neighborhoods.',
    link: '/contact',
  },
  {
    date: 'March 15, 2026',
    tag: 'Global',
    title: 'Argentina Reports Cluster of HPS Cases',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop',
    summary:
      'Health authorities in Argentina confirmed a small cluster of Hantavirus Pulmonary Syndrome cases in the southern region. Contact tracing and rodent control measures are underway.',
    link: '/symptoms',
  },
  {
    date: 'January 10, 2026',
    tag: 'Policy',
    title: 'Workplace Safety Guidelines Updated for Forestry Workers',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop',
    summary:
      'New OSHA-aligned recommendations for outdoor workers in hantavirus-endemic regions emphasize respirator use and pre-shift hazard assessment.',
    link: '/prevention',
  },
]

export default function NewsPage() {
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
                <Radio size={14} />
                Stay Current
              </div>
              <h1 className="text-heading-1 text-dark-900 mb-6">
                News & <span className="text-gradient">Updates</span>
              </h1>
              <p className="text-body-lg text-dark-500 max-w-xl leading-relaxed">
                Latest developments in hantavirus awareness, outbreak monitoring, and public health guidance from around the world.
              </p>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-soft-xl img-glow">
                <Image
                  src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=700&h=500&fit=crop"
                  alt="News and updates"
                  width={700}
                  height={500}
                  className="object-cover w-full h-[420px]"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-soft-xl border border-dark-100/50 max-w-[220px]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600">
                    <Newspaper size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-dark-900 text-sm">6 Updates</p>
                    <p className="text-xs text-dark-400">This quarter</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== NEWS ARTICLES ========== */}
      <section className="py-24 bg-dark-50/50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="space-y-8">
            {newsItems.map((item) => (
              <article
                key={item.title}
                className="card group overflow-hidden"
              >
                <div className="relative h-64 mb-6 overflow-hidden rounded-2xl -mx-8 -mt-8">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={700}
                    height={400}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/50 to-transparent" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="flex items-center gap-1.5 text-xs bg-white/90 backdrop-blur-sm text-dark-600 px-3 py-1.5 rounded-full shadow-sm">
                      <Calendar size={12} />
                      {item.date}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-semibold bg-primary-600/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-full shadow-sm">
                      <Tag size={12} />
                      {item.tag}
                    </span>
                  </div>
                </div>
                <h2 className="text-heading-4 text-dark-900 mb-3">{item.title}</h2>
                <p className="text-body text-dark-500 leading-relaxed mb-6">{item.summary}</p>
                <Link
                  href={item.link}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors group/link"
                >
                  Read related page
                  <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========== STAY UPDATED CTA ========== */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dark-200 to-transparent" />

        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 mx-auto mb-8">
            <Bell size={32} />
          </div>
          <h2 className="text-heading-2 text-dark-900 mb-4">Stay Informed</h2>
          <p className="text-body text-dark-500 mb-8 max-w-2xl mx-auto leading-relaxed">
            Subscribe to our alerts to receive the latest updates on hantavirus awareness, outbreak notifications, and public health guidance directly to your inbox.
          </p>
          <Link href="/contact" className="btn btn-primary py-4 px-10">
            Subscribe to Alerts
            <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </section>

      {/* ========== GALLERY ========== */}
      <section className="py-24 bg-dark-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-tag">Visual Reference</span>
            <h2 className="text-heading-1 text-dark-900 mt-4">In the News</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { src: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&h=300&fit=crop', alt: 'News coverage' },
              { src: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=300&fit=crop', alt: 'Rodent monitoring' },
              { src: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=300&fit=crop', alt: 'Medical updates' },
              { src: 'https://plus.unsplash.com/premium_photo-1663025409161-6ebabbf441b9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDd8fHxlbnwwfHx8fHw%3D', alt: 'Public health' },
              { src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop', alt: 'Medical response' },
              { src: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&h=300&fit=crop', alt: 'Health alerts' },
              { src: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400&h=300&fit=crop', alt: 'Scientific breakthrough' },
              { src: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=400&h=300&fit=crop', alt: 'Diagnostic advances' },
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
