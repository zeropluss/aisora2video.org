import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../styles/globals.css'
import Header from '../components/Header'
import Footer from '../components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AISora2Video - The Sora Prompt Authority | Professional AI Video Generation',
  description: 'Professional Sora AI video generation prompt database with 80%+ success rate. Real testing data, structured formats, and comprehensive industry coverage for optimal video creation.',
  keywords: 'Sora prompts, AI video generation, OpenAI Sora, video prompts, AI video creation, Sora AI, video generation prompts, AI video tools, Sora prompt database, video AI prompts',
  authors: [{ name: 'AISora2Video Team' }],
  creator: 'AISora2Video',
  publisher: 'AISora2Video',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://aisora2video.org'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'AISora2Video - The Sora Prompt Authority',
    description: 'Professional Sora AI video generation prompt database with 80%+ success rate. Real testing data, structured formats, and comprehensive industry coverage.',
    url: 'https://aisora2video.org',
    siteName: 'AISora2Video',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'AISora2Video - The Sora Prompt Authority',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AISora2Video - The Sora Prompt Authority',
    description: 'Professional Sora AI video generation prompt database with 80%+ success rate. Real testing data, structured formats, and comprehensive industry coverage.',
    images: ['/twitter-image.jpg'],
    creator: '@aisora2video',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen bg-white text-gray-900`}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
