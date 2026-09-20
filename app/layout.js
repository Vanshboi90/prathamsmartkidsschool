import Script from 'next/script'
import { Open_Sans, Poppins } from 'next/font/google'
import { SITE_CONFIG } from '@/config/siteConfig'
import './globals.css'

const openSans = Open_Sans({
    subsets: ['latin'],
    variable: '--font-body',
    display: 'swap',
})

const poppins = Poppins({
    subsets: ['latin'],
    weight: ['400', '600', '700'],
    variable: '--font-heading',
    display: 'swap',
})

export const metadata = {
    metadataBase: new URL(SITE_CONFIG.domain),
    title: {
        default: `${SITE_CONFIG.name} | Best Preschool & Daycare in ${SITE_CONFIG.address.area}, ${SITE_CONFIG.address.city}`,
        template: `%s | ${SITE_CONFIG.name}`,
    },
    description:
        `${SITE_CONFIG.name} (${SITE_CONFIG.shortName}) offers joyful, high-quality preschool education, Play Group, Nursery, Jr KG & Sr KG in ${SITE_CONFIG.address.area}, ${SITE_CONFIG.address.city}. Montessori-trained teachers, trilingual learning, and safe environment. Enquire now for admissions!`,
    keywords: [
        'preschool in Bhosari',
        'best preschool in Bhosari Pune',
        'kindergarten Bhosari',
        'nursery admission Pune',
        'Pratham Smart Kids',
        'PSK school',
        'playgroup in Bhosari',
        'Junior KG Bhosari',
        'Senior KG Bhosari',
        'early childhood education Pune',
        'preschool Sant Tukaram Nagar Bhosari',
    ],
    authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.domain }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
    alternates: {
        canonical: '/',
    },
    icons: {
        icon: [
            { url: '/favicon.ico', sizes: 'any' },
            { url: '/logo1.ico', sizes: 'any' },
        ],
        shortcut: '/favicon.ico',
        apple: '/logo1.png',
    },
    openGraph: {
        title: `${SITE_CONFIG.name} | Quality Preschool Education in ${SITE_CONFIG.address.area}, ${SITE_CONFIG.address.city}`,
        description:
            `Building brighter futures for children aged 2-6 years. Play Group, Nursery, Jr KG & Sr KG. Admissions open in ${SITE_CONFIG.address.area}, ${SITE_CONFIG.address.city}.`,
        url: SITE_CONFIG.domain,
        siteName: SITE_CONFIG.name,
        images: [
            {
                url: '/socialshare.png',
                width: 1200,
                height: 630,
                alt: `${SITE_CONFIG.name} Preschool ${SITE_CONFIG.address.area} ${SITE_CONFIG.address.city}`,
            },
        ],
        locale: 'en_IN',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: `${SITE_CONFIG.name} | Best Preschool in ${SITE_CONFIG.address.area}, ${SITE_CONFIG.address.city}`,
        description:
            `Building brighter futures for children aged 2-6 years. Admissions open for Play Group, Nursery, Jr KG & Sr KG in ${SITE_CONFIG.address.area}, ${SITE_CONFIG.address.city}.`,
        images: ['/socialshare.png'],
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
        google: 'TB8nP5VfphGDolmF9c9Gk7bTh6LBLHu4375735uthAQ',
    },
}

const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': ['Preschool', 'School', 'LocalBusiness'],
    name: SITE_CONFIG.name,
    alternateName: [`${SITE_CONFIG.shortName} School`, `${SITE_CONFIG.legalName} ${SITE_CONFIG.address.area}`],
    description:
        `${SITE_CONFIG.name} offers quality preschool education, Play Group, Nursery, Junior KG, and Senior KG in ${SITE_CONFIG.address.area}, ${SITE_CONFIG.address.city}.`,
    url: `${SITE_CONFIG.domain}/`,
    logo: `${SITE_CONFIG.domain}/logo1.png`,
    image: `${SITE_CONFIG.domain}/socialshare.png`,
    telephone: [SITE_CONFIG.phone.primaryDisplay, SITE_CONFIG.phone.secondaryDisplay],
    email: SITE_CONFIG.email,
    address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_CONFIG.address.street,
        addressLocality: `${SITE_CONFIG.address.area}, ${SITE_CONFIG.address.city}`,
        addressRegion: SITE_CONFIG.address.state,
        postalCode: SITE_CONFIG.address.postalCode,
        addressCountry: 'IN',
    },
    geo: {
        '@type': 'GeoCoordinates',
        latitude: SITE_CONFIG.address.geo.latitude,
        longitude: SITE_CONFIG.address.geo.longitude,
    },
    hasMap: SITE_CONFIG.address.mapsUrl,
    openingHoursSpecification: [
        {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '08:00',
            closes: '13:00',
        },
    ],
    founder: {
        '@type': 'Person',
        name: SITE_CONFIG.founder,
    },
    foundingDate: String(SITE_CONFIG.yearEstablished),
    sameAs: [
        SITE_CONFIG.socials.instagram,
        SITE_CONFIG.socials.youtube,
    ],
    priceRange: '₹₹',
}

const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: `What programs are offered at ${SITE_CONFIG.name} in ${SITE_CONFIG.address.area}?`,
            acceptedAnswer: {
                '@type': 'Answer',
                text: `${SITE_CONFIG.name} offers four comprehensive early childhood programs: Play Group (ages 2 to 3.5), Nursery (ages 3 to 4), Junior KG (ages 4 to 5), and Senior KG (ages 5 to 6).`,
            },
        },
        {
            '@type': 'Question',
            name: `Where is ${SITE_CONFIG.name} preschool located in ${SITE_CONFIG.address.city}?`,
            acceptedAnswer: {
                '@type': 'Answer',
                text: `${SITE_CONFIG.name} is located at ${SITE_CONFIG.address.full}.`,
            },
        },
        {
            '@type': 'Question',
            name: `What are the school timings and contact numbers for ${SITE_CONFIG.name}?`,
            acceptedAnswer: {
                '@type': 'Answer',
                text: `The school operates ${SITE_CONFIG.timings.days} from ${SITE_CONFIG.timings.hours}. Parents can reach out at ${SITE_CONFIG.phone.primaryDisplay} or ${SITE_CONFIG.phone.secondaryDisplay}, or email ${SITE_CONFIG.email}.`,
            },
        },
        {
            '@type': 'Question',
            name: `How can parents submit an admission enquiry for ${SITE_CONFIG.name}?`,
            acceptedAnswer: {
                '@type': 'Answer',
                text: `Parents can fill out the online admission enquiry form at ${SITE_CONFIG.domain}/#contact, connect via WhatsApp (+${SITE_CONFIG.phone.whatsapp}), or visit the campus in ${SITE_CONFIG.address.area}.`,
            },
        },
    ],
}

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${openSans.variable} ${poppins.variable}`} suppressHydrationWarning>
            <head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" sizes="any" />
                <link rel="icon" href="/logo1.ico" sizes="any" />
                <link rel="apple-touch-icon" href="/logo1.png" />
                <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context" />
                {/* Local Business & School Schema for SEO/GEO */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
                />
                {/* FAQ Schema for AEO / AI Search Answers */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />
            </head>
            <body>
                {/* Google tag (gtag.js) */}
                <Script
                    src="https://www.googletagmanager.com/gtag/js?id=G-E8FZY87Q1B"
                    strategy="afterInteractive"
                />
                <Script id="google-analytics" strategy="afterInteractive">
                    {`
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', 'G-E8FZY87Q1B');
                    `}
                </Script>
                {children}
            </body>
        </html>
    )
}
