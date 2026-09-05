import Link from 'next/link'
import { ArrowLeft, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import styles from './terms.module.css'

export const metadata = {
    title: 'Terms & Conditions',
    description: 'Terms and Conditions for Pratham Smart Kids preschool in Bhosari, Pune. Read our policies on website use, enquiries, and admissions.',
    alternates: {
        canonical: 'https://prathamsmartkids.vercel.app/terms',
    },
}

export default function TermsPage() {
    return (
        <div className={styles.pageWrapper}>
            <Navbar />

            <div className={styles.headerBanner}>
                <Link href="/" className={styles.backBtn}>
                    <ArrowLeft size={18} />
                    <span>Back to Home</span>
                </Link>
                <h1 className={styles.title}>Terms & Conditions</h1>
                <p className={styles.lastUpdated}>Last Updated: September 5, 2026</p>
            </div>

            <main className={styles.container}>
                <div className={styles.contentCard}>
                    <div className={styles.intro}>
                        <p>
                            Welcome to <strong>Pratham Smart Kids</strong> (“Pratham Smart Kids,” “School,” “we,” “us,” or “our”).
                        </p>
                        <p>
                            These Terms and Conditions (“Terms”) govern your access to and use of the Pratham Smart Kids website,{' '}
                            <strong>https://prathamsmartkids.vercel.app/</strong>, and the information and enquiry services available through the website (collectively, the “Website”).
                        </p>
                        <p>
                            By accessing or using our Website, you acknowledge that you have read, understood, and agreed to these Terms. If you do not agree with these Terms, please discontinue use of the Website.
                        </p>
                    </div>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>1. About Pratham Smart Kids</h2>
                        <p>Pratham Smart Kids is a preschool located at:</p>
                        <p>
                            <strong>Shri Krishna Park, Sant Tukaram Nagar,<br />
                            Bhosari, Pune – 411039, Maharashtra, India<br />
                            Opposite Aggarwal Traders</strong>
                        </p>
                        <p>We provide preschool education and early childhood learning programs for young children.</p>
                        <p>
                            The Website is intended to provide parents and guardians with information about our preschool, programs, activities, educational approach, facilities, contact information, and admission enquiries.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>2. Use of the Website</h2>
                        <p>You may use this Website for lawful and personal purposes, including:</p>
                        <ul>
                            <li>Learning about Pratham Smart Kids and its preschool programs.</li>
                            <li>Making an admission enquiry.</li>
                            <li>Contacting the School.</li>
                            <li>Obtaining general information about our activities and services.</li>
                        </ul>
                        <p>You agree not to use the Website for any unlawful, fraudulent, abusive, or unauthorized purpose.</p>
                        <p>
                            You must not attempt to interfere with the operation, security, or availability of the Website or gain unauthorized access to any part of the Website or its underlying systems.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>3. Admission Enquiries</h2>
                        <p>
                            The Website provides an admission enquiry facility for parents and guardians who are interested in learning more about our preschool programs.
                        </p>
                        <p>
                            <strong>Submitting an enquiry through the Website does not constitute an admission application and does not guarantee admission.</strong>
                        </p>
                        <p>
                            Pratham Smart Kids does not currently process or complete admissions through the Website. Admission-related decisions, documentation, eligibility, availability of seats, fees, and other formalities will be communicated directly by the School.
                        </p>
                        <p>
                            After receiving an enquiry, an authorized representative of Pratham Smart Kids may contact the parent or guardian using the contact details provided.
                        </p>
                        <p>
                            The School reserves the right to determine admission availability and requirements in accordance with its applicable policies.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>4. Accuracy of Information</h2>
                        <p>
                            We make reasonable efforts to ensure that information published on the Website is accurate and up to date.
                        </p>
                        <p>
                            However, information concerning programs, age groups, activities, schedules, staff, facilities, events, and other School-related matters may change from time to time.
                        </p>
                        <p>
                            The School reserves the right to modify, update, suspend, or discontinue any information, program, activity, or feature without prior notice.
                        </p>
                        <p>
                            Information displayed on the Website should therefore be considered general information and not a binding promise or guarantee of any particular service, facility, program, schedule, or activity.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>5. Information Submitted Through Enquiry Forms</h2>
                        <p>When submitting an enquiry through our Website, you may be asked to provide information such as:</p>
                        <ul>
                            <li>Parent or guardian name.</li>
                            <li>Phone number.</li>
                            <li>Email address.</li>
                            <li>Program of interest.</li>
                            <li>Message or other enquiry details.</li>
                        </ul>
                        <p>You agree to provide information that is accurate and complete to the best of your knowledge.</p>
                        <p>You are responsible for ensuring that the contact information you provide is correct so that we can respond to your enquiry.</p>
                        <p>
                            If you provide information concerning a child, you confirm that you are the child&apos;s parent, legal guardian, or otherwise authorized to provide such information.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>6. Communication With Parents and Guardians</h2>
                        <p>
                            By submitting an enquiry, you understand that Pratham Smart Kids may contact you regarding your enquiry, preschool programs, admission information, or related matters.
                        </p>
                        <p>
                            We may contact you using the phone number, email address, WhatsApp, SMS, or other contact details provided by you.
                        </p>
                        <p>
                            We will use reasonable efforts to communicate relevant information; however, we do not guarantee that every enquiry will receive an immediate response.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>7. Privacy and Personal Information</h2>
                        <p>Pratham Smart Kids respects the privacy of parents, guardians, and website visitors.</p>
                        <p>Information submitted through our enquiry forms may be used to:</p>
                        <ul>
                            <li>Respond to your enquiry.</li>
                            <li>Provide information about our preschool programs.</li>
                            <li>Contact you regarding admission-related questions.</li>
                            <li>Communicate information reasonably connected with your enquiry.</li>
                            <li>Maintain appropriate records of enquiries.</li>
                        </ul>
                        <p>We do not intend for the enquiry form to collect unnecessary sensitive personal information.</p>
                        <p>Please do not submit confidential, highly sensitive, or unnecessary personal information through the Website enquiry form.</p>
                        <p>
                            For more information about how we collect, use, store, and protect personal information, please refer to our{' '}
                            <Link href="/privacy" style={{ color: '#0b63ce', textDecoration: 'underline' }}>
                                Privacy Policy
                            </Link>.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>8. Children&apos;s Information</h2>
                        <p>
                            Because Pratham Smart Kids provides services for young children, parents and legal guardians should exercise appropriate care when providing information concerning a child.
                        </p>
                        <p>
                            Parents or guardians are responsible for ensuring that any information they provide to the School concerning a child is accurate and that they are authorized to provide such information.
                        </p>
                        <p>
                            Where information concerning a child&apos;s health, allergies, medical needs, emergency contacts, or other safety-related matters is required for the School&apos;s purposes, such information should be provided directly to the School through the appropriate admission or school process rather than through the general Website enquiry form.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>9. Photographs, Videos and School Activities</h2>
                        <p>
                            Pratham Smart Kids may conduct school activities, celebrations, educational programs, events, and other activities that may involve photography or video recording.
                        </p>
                        <p>
                            Any use of a child&apos;s identifiable photograph, video, name, or similar information for promotional, educational, documentation, or communication purposes will be subject to the applicable consent, authorization, School policies, and privacy practices.
                        </p>
                        <p>
                            Parents, guardians, visitors, and other persons must not photograph, record, publish, or distribute photographs or videos of other children, parents, teachers, or School activities without appropriate permission.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>10. Intellectual Property</h2>
                        <p>Unless otherwise stated, the content available on this Website, including:</p>
                        <ul>
                            <li>School name and branding.</li>
                            <li>Logos.</li>
                            <li>Text and written content.</li>
                            <li>Photographs.</li>
                            <li>Graphics.</li>
                            <li>Videos.</li>
                            <li>Designs.</li>
                            <li>Educational content.</li>
                            <li>Website layout and visual elements.</li>
                        </ul>
                        <p>is owned by, created for, or lawfully used by Pratham Smart Kids and may be protected by applicable intellectual property laws.</p>
                        <p>You may access and view the Website for personal and non-commercial purposes.</p>
                        <p>
                            You must not reproduce, copy, modify, distribute, publish, sell, or commercially exploit substantial portions of the Website or its content without prior written permission from Pratham Smart Kids.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>11. Third-Party Links</h2>
                        <p>
                            The Website may contain links to third-party websites or services, including social media platforms, maps, communication services, or other external websites.
                        </p>
                        <p>These third-party websites are operated independently of Pratham Smart Kids.</p>
                        <p>
                            We do not control and are not responsible for the content, availability, security, privacy practices, or policies of third-party websites.
                        </p>
                        <p>Your use of third-party websites is subject to the terms and privacy policies of those third parties.</p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>12. Website Availability</h2>
                        <p>We make reasonable efforts to keep the Website accessible and functioning properly.</p>
                        <p>However, we do not guarantee that the Website will always be available, uninterrupted, secure, or error-free.</p>
                        <p>
                            The Website may occasionally be unavailable due to maintenance, technical issues, hosting problems, internet connectivity, system failures, or circumstances beyond our reasonable control.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>13. No Guarantee of Website Information</h2>
                        <p>The information provided on the Website is intended for general informational purposes.</p>
                        <p>
                            Although we make reasonable efforts to maintain accurate information, we do not guarantee that all information will always be complete, current, accurate, or free from errors.
                        </p>
                        <p>
                            Parents and guardians should contact Pratham Smart Kids directly for the latest information concerning admission availability, program details, fees, schedules, and other School matters.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>14. Prohibited Activities</h2>
                        <p>You agree not to:</p>
                        <ul>
                            <li>Use the Website for any unlawful purpose.</li>
                            <li>Submit false, misleading, or fraudulent information.</li>
                            <li>Impersonate another person or organization.</li>
                            <li>Attempt to gain unauthorized access to the Website or its systems.</li>
                            <li>Introduce viruses, malware, or other harmful material.</li>
                            <li>Interfere with the Website&apos;s operation or security.</li>
                            <li>Copy or reproduce Website content for unauthorized commercial purposes.</li>
                            <li>Use the School&apos;s name, logo, photographs, or other intellectual property without permission.</li>
                            <li>Use the Website in a manner that could harm children, parents, staff, or the School community.</li>
                        </ul>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>15. Disclaimer</h2>
                        <p>The Website and its content are provided for general informational purposes.</p>
                        <p>
                            Pratham Smart Kids makes reasonable efforts to provide useful and accurate information but does not guarantee that the Website or its content will always be complete, accurate, current, or error-free.
                        </p>
                        <p>
                            Information available on the Website should not be considered legal, medical, psychological, financial, or other professional advice. Where professional advice is required, parents or guardians should consult an appropriately qualified professional.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>16. Limitation of Liability</h2>
                        <p>To the maximum extent permitted by applicable law, Pratham Smart Kids shall not be responsible for losses or damages arising solely from:</p>
                        <ul>
                            <li>Temporary unavailability of the Website.</li>
                            <li>Technical errors or interruptions.</li>
                            <li>Reliance on general information published on the Website.</li>
                            <li>Third-party websites or services linked from the Website.</li>
                            <li>Errors or omissions in Website content.</li>
                        </ul>
                        <p>
                            Nothing in these Terms is intended to exclude or limit any liability or statutory right that cannot lawfully be excluded or limited under applicable Indian law.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>17. Indemnification</h2>
                        <p>
                            To the extent permitted by applicable law, you agree to indemnify and hold harmless Pratham Smart Kids, its management, employees, representatives, and authorized personnel from claims, losses, damages, liabilities, or expenses arising from your unlawful or unauthorized use of the Website or your violation of these Terms.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>18. Changes to These Terms</h2>
                        <p>Pratham Smart Kids may update or modify these Terms from time to time.</p>
                        <p>Any updated Terms will be published on this page with a revised “Last Updated” date.</p>
                        <p>We encourage parents and visitors to review this page periodically.</p>
                        <p>
                            Your continued use of the Website after changes are published constitutes acceptance of the revised Terms, to the extent permitted by applicable law.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>19. Governing Law and Jurisdiction</h2>
                        <p>These Terms shall be governed by and interpreted in accordance with the laws of India.</p>
                        <p>
                            Subject to applicable law, courts having jurisdiction in Pune, Maharashtra, India shall have jurisdiction over disputes arising out of or relating to these Terms or your use of the Website.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>20. Severability</h2>
                        <p>
                            If any provision of these Terms is found to be invalid, unlawful, or unenforceable, that provision shall be modified or removed to the minimum extent necessary, and the remaining provisions shall continue in full force and effect.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>21. Contact Us</h2>
                        <p>If you have any questions about these Terms and Conditions, please contact us:</p>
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
