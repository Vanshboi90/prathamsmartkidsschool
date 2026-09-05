import Link from 'next/link'
import { ArrowLeft, MapPin, Phone, Mail, ShieldCheck } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import styles from './privacy.module.css'

export const metadata = {
    title: 'Privacy Policy',
    description: 'Privacy Policy for Pratham Smart Kids preschool in Bhosari, Pune. Learn how we handle your enquiry information and protect student data.',
    alternates: {
        canonical: 'https://prathamsmartkids.vercel.app/privacy',
    },
}

export default function PrivacyPage() {
    return (
        <div className={styles.pageWrapper}>
            <Navbar />

            <div className={styles.headerBanner}>
                <Link href="/" className={styles.backBtn}>
                    <ArrowLeft size={18} />
                    <span>Back to Home</span>
                </Link>
                <h1 className={styles.title}>Privacy Policy</h1>
                <p className={styles.lastUpdated}>Last Updated: September 5, 2026</p>
            </div>

            <main className={styles.container}>
                <div className={styles.contentCard}>
                    <div className={styles.intro}>
                        <p>
                            At <strong>Pratham Smart Kids</strong> (“School,” “we,” “us,” or “our”), we respect your privacy and are committed to protecting the personal information of parents, guardians, and visitors who interact with our website,{' '}
                            <strong>https://prathamsmartkids.vercel.app/</strong>.
                        </p>
                        <p>
                            This Privacy Policy explains what information we collect when you visit our website or submit an admission enquiry, how we use that information, and how we protect your personal details.
                        </p>
                    </div>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>1. Information We Collect</h2>
                        <p>We only collect personal information that you voluntarily provide through our website&apos;s Admission Enquiry form or direct communications:</p>
                        <ul>
                            <li><strong>Parent or Guardian Name:</strong> To address you personally in communications.</li>
                            <li><strong>Contact Phone Number:</strong> To contact you regarding admission queries, program details, and school visits.</li>
                            <li><strong>Email Address:</strong> To send admission brochures, curriculum information, and updates if provided.</li>
                            <li><strong>Program of Interest:</strong> (Play Group, Nursery, Junior KG, or Senior KG) to tailor our response to your child&apos;s educational stage.</li>
                            <li><strong>Enquiry Message:</strong> Any specific questions, comments, or notes you submit to us.</li>
                        </ul>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>2. How We Use Your Information</h2>
                        <p>The information submitted through our enquiry form is used solely for school-related purposes:</p>
                        <ul>
                            <li>Responding to your questions regarding admissions, fees, timings, and facilities.</li>
                            <li>Scheduling campus visits and counseling meetings with school coordinators.</li>
                            <li>Providing relevant details about our preschool curriculum, events, and academic calendar.</li>
                            <li>Maintaining internal records of admission enquiries for the academic year.</li>
                        </ul>
                        <p><strong>We never sell, rent, or trade your personal information to third-party marketing companies.</strong></p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>3. Children&apos;s Information and Safety</h2>
                        <p>
                            Protecting the privacy and well-being of young children is our utmost priority:
                        </p>
                        <ul>
                            <li>Our website enquiry form collects minimal details (only program level) and does not require detailed child profiles.</li>
                            <li>Sensitive child data (birth certificates, medical records, vaccination certificates, allergy information, and emergency contacts) is collected only during formal, in-person admission procedures with written parental consent.</li>
                            <li>Parents or guardians submitting enquiries confirm that they have the legal authority to represent the child.</li>
                        </ul>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>4. Photography and School Event Media</h2>
                        <p>
                            Photographs and videos displayed on our website showcase our vibrant school life, cultural celebrations (such as Annual Day, Palkhi Sohla, sports sessions, and creative play).
                        </p>
                        <p>
                            All media featuring enrolled students is handled in compliance with school policies and parental consent obtained during formal school enrollment. Visitors and parents are strictly prohibited from copying, republishing, or commercially using any photos or media of students from this website without explicit authorization.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>5. Data Security</h2>
                        <p>
                            We employ reasonable administrative, technical, and physical security measures to safeguard your contact details from unauthorized access, alteration, disclosure, or destruction. However, no internet transmission is 100% secure, and we advise parents not to share confidential passwords or unnecessary sensitive data via standard web forms.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>6. Third-Party Services</h2>
                        <p>Our website utilizes selected trusted third-party tools to improve your experience:</p>
                        <ul>
                            <li><strong>Google Maps:</strong> Embedded on our contact section to help parents easily navigate to our campus in Bhosari, Pune.</li>
                            <li><strong>WhatsApp Link:</strong> Enables quick, direct chat communication between parents and our school staff.</li>
                            <li><strong>Google Apps Script / Sheets:</strong> Used securely to deliver your enquiry submission directly to our admission counselors.</li>
                        </ul>
                        <p>These third-party platforms have their own privacy policies governing data they process independently.</p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>7. Parental Rights and Updating Your Data</h2>
                        <p>Parents and guardians have the right to:</p>
                        <ul>
                            <li>Request confirmation of whether we hold their enquiry information.</li>
                            <li>Request correction, update, or deletion of their contact information from our enquiry records.</li>
                            <li>Opt out of further calls or messages regarding admission follow-ups.</li>
                        </ul>
                        <p>To exercise any of these options, simply contact us using the phone numbers or email below.</p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>8. Changes to This Policy</h2>
                        <p>
                            We may occasionally update this Privacy Policy to reflect improvements in our practices or changes in applicable legal standards. Any revisions will be published here with an updated &quot;Last Updated&quot; date.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>9. Contact Us</h2>
                        <p>If you have any questions or concerns regarding our Privacy Policy or data handling, please contact us:</p>
                        <div className={styles.contactCard}>
                            <p><strong>Pratham Smart Kids</strong></p>
                            <p>
                                <MapPin size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px' }} />
                                Shri Krishna Park, Sant Tukaram Nagar, Bhosari, Pune – 411039, Maharashtra, India (Opposite Aggarwal Traders)
                            </p>
                            <p>
                                <Phone size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px' }} />
                                Phone: <a href="tel:8329238279">8329238279</a> / <a href="tel:9420201438">9420201438</a>
                            </p>
                            <p>
                                <Mail size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px' }} />
                                Email: <a href="mailto:prathamsamrtkids@gmail.com">prathamsamrtkids@gmail.com</a>
                            </p>
                            <p>
                                Website:{' '}
                                <a href="https://prathamsmartkids.vercel.app/" target="_blank" rel="noopener noreferrer">
                                    https://prathamsmartkids.vercel.app/
                                </a>
                            </p>
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    )
}
