import Link from 'next/link'
import { Home, MessageCircle, ArrowLeft } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import styles from './not-found.module.css'

export const metadata = {
    title: '404 - Page Not Found | Pratham Smart Kids',
    description: 'The page you are looking for does not exist. Return to Pratham Smart Kids preschool homepage or contact us.',
}

export default function NotFound() {
    return (
        <div className={styles.wrapper}>
            <Navbar />

            <main className={styles.main}>
                <div className={styles.card}>
                    <span className={styles.badge}>Recess Time!</span>
                    <div className={styles.code}>404</div>
                    <h1 className={styles.title}>Oops! This page wandered away</h1>
                    <p className={styles.description}>
                        Looks like this page took a break and ran off to the playground.
                        Don&apos;t worry, you can easily head back home or contact us for any preschool admission enquiries!
                    </p>

                    <div className={styles.actions}>
                        <Link href="/" className={styles.homeBtn}>
                            <Home size={18} />
                            <span>Return to Home</span>
                        </Link>
                        <Link href="/#contact" className={styles.enquiryBtn}>
                            <MessageCircle size={18} />
                            <span>Admission Enquiry</span>
                        </Link>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
