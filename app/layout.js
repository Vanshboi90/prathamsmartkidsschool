import { Open_Sans, Poppins } from 'next/font/google'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'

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
    metadataBase: new URL('https://prathamsmartkids.vercel.app'),
    title: {
        default: 'Pratham Smart Kids | Best Preschool & Daycare in Bhosari, Pune',
        template: '%s | Pratham Smart Kids',
    },
    description:
        'Pratham Smart Kids (PSK) offers joyful, high-quality preschool education, Play Group, Nursery, Jr KG & Sr KG in Bhosari, Pune. Montessori-trained teachers, trilingual learning, and safe environment. Enquire now for admissions!',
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
    authors: [{ name: 'Pratham Smart Kids', url: 'https://prathamsmartkids.vercel.app' }],
    creator: 'Pratham Smart Kids',
    publisher: 'Pratham Smart Kids',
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
        title: 'Pratham Smart Kids | Quality Preschool Education in Bhosari, Pune',
        description:
            'Building brighter futures for children aged 2-6 years. Play Group, Nursery, Jr KG & Sr KG. Admissions open in Bhosari, Pune.',
        url: 'https://prathamsmartkids.vercel.app',
        siteName: 'Pratham Smart Kids',
        images: [
            {
                url: '/socialshare.png',
                width: 1200,
                height: 630,
                alt: 'Pratham Smart Kids Preschool Bhosari Pune',
            },
        ],
        locale: 'en_IN',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Pratham Smart Kids | Best Preschool in Bhosari, Pune',
        description:
            'Building brighter futures for children aged 2-6 years. Admissions open for Play Group, Nursery, Jr KG & Sr KG in Bhosari, Pune.',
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
}

const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': ['Preschool', 'School', 'LocalBusiness'],
    name: 'Pratham Smart Kids',
    alternateName: ['PSK School', 'Pratham Smart Kids School Bhosari'],
    description:
        'Pratham Smart Kids offers quality preschool education, Play Group, Nursery, Junior KG, and Senior KG in Bhosari, Pune.',
    url: 'https://prathamsmartkids.vercel.app/',
    logo: 'https://prathamsmartkids.vercel.app/logo1.png',
    image: 'https://prathamsmartkids.vercel.app/socialshare.png',
    telephone: ['+91-9420201438', '+91-8329238279'],
    email: 'prathamsamrtkids@gmail.com',
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'Shri Krishna Park, Sant Tukaram Nagar, Opposite Aggarwal Traders',
        addressLocality: 'Bhosari, Pune',
        addressRegion: 'Maharashtra',
        postalCode: '411039',
        addressCountry: 'IN',
    },
    geo: {
        '@type': 'GeoCoordinates',
        latitude: 18.6279809,
        longitude: 73.8639729,
    },
    hasMap: 'https://maps.app.goo.gl/3TgCmfMgrPNbLdvU8',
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
        name: 'Kamal Sunil Bhume',
    },
    foundingDate: '2012',
    sameAs: [
        'https://www.instagram.com/kamalbhume',
        'https://www.youtube.com/@PrathamSmartKidsSchool',
    ],
    priceRange: '₹₹',
}

const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'What programs are offered at Pratham Smart Kids in Bhosari?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Pratham Smart Kids offers four comprehensive early childhood programs: Play Group (ages 2 to 3.5), Nursery (ages 3 to 4), Junior KG (ages 4 to 5), and Senior KG (ages 5 to 6).',
            },
        },
        {
            '@type': 'Question',
            name: 'Where is Pratham Smart Kids preschool located in Pune?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Pratham Smart Kids is located at Shri Krishna Park, Sant Tukaram Nagar, Opposite Aggarwal Traders, Bhosari, Pune, Maharashtra 411039.',
            },
        },
        {
            '@type': 'Question',
            name: 'What are the school timings and contact numbers for Pratham Smart Kids?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'The school operates Monday to Saturday from 8:00 AM to 1:00 PM. Parents can reach out at 9420201438 or 8329238279, or email prathamsamrtkids@gmail.com.',
            },
        },
        {
            '@type': 'Question',
            name: 'How can parents submit an admission enquiry for Pratham Smart Kids?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Parents can fill out the online admission enquiry form at https://prathamsmartkids.vercel.app/#contact, connect via WhatsApp (+91 9420201438), or visit the campus in Bhosari.',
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
                {children}
                <Analytics />
            </body>
        </html>
    )
}
