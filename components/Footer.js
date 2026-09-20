'use client'

import { Instagram, Youtube } from 'lucide-react'
import Link from 'next/link'
import { SITE_CONFIG } from '@/config/siteConfig'
import { scrollToSection } from '@/utils/scroll'
import styles from './Footer.module.css'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer id="footer" className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.content}>
                    {/* Brand Section */}
                    <div className={styles.brand}>
                        <h3 className={styles.brandName}>{SITE_CONFIG.name}</h3>
                        <p className={styles.slogan}>{SITE_CONFIG.tagline}</p>
                        <p className={styles.description}>
                            Building brighter futures for children since {SITE_CONFIG.yearEstablished} in {SITE_CONFIG.address.area}, {SITE_CONFIG.address.city}.
                        </p>
                        <div className={styles.socialLinks}>
                            <a
                                href={SITE_CONFIG.socials.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                                aria-label={`Visit ${SITE_CONFIG.name} on Instagram`}
                            >
                                <Instagram size={22} />
                                <span>Follow us on Instagram</span>
                            </a>
                            <a
                                href={SITE_CONFIG.socials.youtube}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.youtubeLink}
                                aria-label={`Subscribe to ${SITE_CONFIG.name} on YouTube`}
                            >
                                <Youtube size={22} />
                                <span>Subscribe on YouTube</span>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className={styles.links}>
                        <h4 className={styles.linkTitle}>Quick Links</h4>
                        <ul className={styles.linkList}>
                            <li>
                                <button type="button" onClick={() => scrollToSection('home')}>Home</button>
                            </li>
                            <li>
                                <button type="button" onClick={() => scrollToSection('about')}>About Us</button>
                            </li>
                            <li>
                                <button type="button" onClick={() => scrollToSection('programs')}>Programs</button>
                            </li>
                            <li>
                                <button type="button" onClick={() => scrollToSection('contact')}>Contact &amp; Enquiry</button>
                            </li>
                            <li>
                                <Link href="/terms">Terms &amp; Conditions</Link>
                            </li>
                            <li>
                                <Link href="/privacy">Privacy Policy</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Programs */}
                    <div className={styles.links}>
                        <h4 className={styles.linkTitle}>Our Programs</h4>
                        <ul className={styles.linkList}>
                            {SITE_CONFIG.programs.map((prog) => (
                                <li key={prog.id}>{prog.name} ({prog.age})</li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className={styles.contactInfo}>
                        <h4 className={styles.linkTitle}>Contact Us</h4>
                        <ul className={styles.linkList}>
                            <li>
                                <a href={`tel:${SITE_CONFIG.phone.primary}`}>📞 {SITE_CONFIG.phone.primaryDisplay}</a>
                            </li>
                            <li>
                                <a href={`tel:${SITE_CONFIG.phone.secondary}`}>📞 {SITE_CONFIG.phone.secondaryDisplay}</a>
                            </li>
                            <li>
                                <a href={`mailto:${SITE_CONFIG.email}`}>
                                    ✉️ {SITE_CONFIG.email}
                                </a>
                            </li>
                            <li>🕐 {SITE_CONFIG.timings.display}</li>
                            <li>📍 {SITE_CONFIG.address.area}, {SITE_CONFIG.address.city} - {SITE_CONFIG.address.postalCode}</li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className={styles.bottom}>
                    <p className={styles.copyright}>
                        © {currentYear} {SITE_CONFIG.name}. All rights reserved.
                    </p>
                    <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.875rem' }}>
                        <Link href="/terms" style={{ color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none' }}>
                            Terms &amp; Conditions
                        </Link>
                        <span style={{ color: 'rgba(255, 255, 255, 0.3)' }}>•</span>
                        <Link href="/privacy" style={{ color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none' }}>
                            Privacy Policy
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

