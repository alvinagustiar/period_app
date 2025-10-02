import type { Metadata } from 'next';
import { Analytics } from "@vercel/analytics/next"
import './globals.css';
import { Inter, Poppins } from 'next/font/google';

const inter = Inter({ 
  subsets: ['latin'], 
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({ 
  subsets: ['latin'], 
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Alvin Agustiar - Frontend Developer & Freelancer Web & Mobile',
  description: 'Portfolio Alvin Agustiar, Frontend Developer dan Freelancer Indonesia yang ahli dalam Flutter, React.js, dan pengembangan aplikasi mobile. Lihat proyek dan pengalaman saya.',
  keywords: [
    'Alvin Agustiar',
    'Frontend Developer Mataram',
    'Flutter Developer Mataram',
    'React.js Developer Mataram',
    'Mobile App Developer Mataram',
    'Freelancer Mataram',
    'Portfolio Developer Mataram',
    'Pengembangan Web Mataram',
    'Pengembangan Mobile Mataram',
    'Developer Mataram',
    'Programmer Mataram',
    'Web Developer Mataram',
    'Mobile Developer Mataram',
    'UI/UX Developer Mataram',
    'Fullstack Developer Mataram',
    'blockchain Developer',
    'Programmer Mataram',
    'Santri Pandawa'
  ],
  authors: [{ name: 'Alvin Agustiar' }],
  creator: 'Alvin Agustiar',
  publisher: 'Alvin Agustiar',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://alvinagustiar.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Alvin Agustiar - Frontend Developer & Freelancer Web & Mobile',
    description: 'Portfolio Alvin Agustiar, Frontend Developer dan Freelancer Web & Mobile yang ahli dalam Flutter, React.js, dan pengembangan aplikasi mobile.',
    url: 'https://alvinagustiar.vercel.app',
    siteName: 'Portfolio Alvin Agustiar',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'Alvin Agustiar - Frontend Developer & Freelancer Web & Mobile App',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alvin Agustiar - Frontend Developer & Freelancer Web & Mobile',
    description: 'Portfolio Alvin Agustiar, Frontend Developer dan Freelancer Web & Mobile yang ahli dalam Flutter, React.js, dan pengembangan aplikasi mobile.',
    images: ['/logo.png'],
    creator: '@alvinagustiar',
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
  category: 'technology',
  classification: 'Portfolio Website',
  other: {
    'geo.region': 'ID-NB',
    'geo.placename': 'Mataram',
    'geo.position': '-8.5833;116.1167',
    'ICBM': '-8.5833, 116.1167',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`scroll-smooth ${inter.variable} ${poppins.variable}`}>
      <head>
        <link rel="icon" href="/logo.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/logo.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/logo.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/logo.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0F172A" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        
        {/* Schema.org Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Alvin Agustiar",
              "jobTitle": "Frontend Developer & Freelancer",
              "description": "Developer muda yang passionate dalam pengembangan aplikasi mobile dan web",
              "url": "https://alvinagustiar.vercel.app",
              "sameAs": [
                "https://github.com/alvinagustiar",
                "https://instagram.com/alvinagustiar",
              ],
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Mataram",
                "addressRegion": "Nusa Tenggara Barat",
                "addressCountry": "ID"
              },
              "worksFor": {
                "@type": "Organization",
                "name": "Freelance"
              },
              "alumniOf": {
                "@type": "Organization",
                "name": "Universitas Bumigora"
              },
              "knowsAbout": [
                "Flutter",
                "React.js",
                "JavaScript",
                "Mobile Development",
                "Web Development"
              ]
            })
          }}
        />
        
        {/* Additional SEO Meta Tags */}
        <meta name="author" content="Alvin Agustiar" />
        <meta name="copyright" content="Alvin Agustiar" />
        <meta name="language" content="Indonesian" />
        <meta name="coverage" content="Worldwide" />
        <meta name="distribution" content="Global" />
        <meta name="rating" content="General" />
        <meta name="revisit-after" content="7 days" />
        <meta name="google-site-verification" content="your-google-verification-code" />
        
        {/* Preconnect for Performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://github.com" />
        <link rel="preconnect" href="https://instagram.com" />
      </head>
      <body className={`antialiased ${inter.className}`}>
        {children}
      </body>
    </html>
  );
}
