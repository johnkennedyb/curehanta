import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'HantaAware | Hantavirus Prevention & Awareness',
  description:
    'Public health initiative for hantavirus education, prevention guidelines, symptom awareness, and advocacy toward treatments and vaccines.',
  keywords: [
    'hantavirus',
    'HPS',
    'HFRS',
    'prevention',
    'public health',
    'rodent borne disease',
    'clinical trials',
    'hantavirus awareness',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
