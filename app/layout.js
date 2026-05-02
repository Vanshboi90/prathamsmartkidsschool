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
    title: 'Pratham Smart Kids - Quality Preschool Education in Bhosari, Pune',
    description: 'Pratham Smart Kids (PSK) - Education for everyone. Offering Play Group, Nursery, JR KG, and SR KG in Bhosari, Pune. Admissions open for 2026.',
    keywords: 'preschool, kindergarten, nursery, Bhosari, Pune, Pratham Smart Kids, PSK, early education',
    authors: [{ name: 'Pratham Smart Kids' }],
    icons: {
        icon: '/logo1.ico',
    },
    openGraph: {
        title: 'Pratham Smart Kids - Quality Preschool Education',
        description: 'Quality preschool education in Bhosari, Pune. Admissions open!',
        type: 'website',
    },
}

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${openSans.variable} ${poppins.variable}`} suppressHydrationWarning>
            <head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/logo1.ico" />
            </head>
            <body>
                {children}
                <Analytics />
            </body>
        </html>
    )
}
