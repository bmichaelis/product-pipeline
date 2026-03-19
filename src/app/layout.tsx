import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Water Softener Salt Delivery — Utah County | GetSaltEase',
  description:
    'GetSaltEase sends local high school athletes to refill your water softener salt on a schedule. Serving all of Utah County. Starting at $20/quarter.',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'GetSaltEase',
  description:
    'GetSaltEase sends local high school athletes to refill your water softener salt on a schedule. Serving all of Utah County, Utah. Starting at $20 per quarter.',
  url: 'https://getsaltease.com',
  telephone: '',
  email: 'hello@getsaltease.com',
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'UT',
    addressCountry: 'US',
  },
  areaServed: [
    'Lehi, UT',
    'American Fork, UT',
    'Pleasant Grove, UT',
    'Orem, UT',
    'Provo, UT',
    'Springville, UT',
    'Spanish Fork, UT',
    'Mapleton, UT',
    'Saratoga Springs, UT',
    'Eagle Mountain, UT',
  ],
  serviceArea: {
    '@type': 'AdministrativeArea',
    name: 'Utah County, Utah',
  },
  priceRange: '$20–$30 per visit (plus $7/bag for salt)',
  currenciesAccepted: 'USD',
  paymentAccepted: 'Cash, Credit Card',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Water Softener Salt Delivery Services',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Quarterly Subscription',
        price: '20.00',
        priceCurrency: 'USD',
        description:
          'One scheduled water softener salt refill visit per quarter. We carry and load the salt.',
      },
      {
        '@type': 'Offer',
        name: 'On-Demand Visit',
        price: '30.00',
        priceCurrency: 'USD',
        description: 'One-time water softener salt refill visit. No commitment required.',
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-neutral-50 text-neutral-800">
        {children}
      </body>
    </html>
  )
}
