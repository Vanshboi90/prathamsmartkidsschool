'use client'

import { Instagram, Youtube } from 'lucide-react'
import styles from './Footer.module.css'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    const scrollToSection = (id) => {
        const element = document.getElementById(id)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <footer id="footer" className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.content}>
                    {/* Brand Section */}
                    <div className={styles.brand}>
                        <h3 className={styles.brandName}>Pratham Smart Kids</h3>
                        <p className={styles.slogan}>Education for everyone</p>
                        <p className={styles.description}>
                            Building brighter futures for children since 2012 in Bhosari, Pune.
                        </p>
                        <div className={styles.socialLinks}>
                            <a
                                href="https://www.instagram.com/kamalbhume"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                            >
                                <Instagram size={24} />
                                <span>Follow us on Instagram</span>
                            </a>
                            <a
                                href="https://www.youtube.com/@PrathamSmartKidsSchool"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.youtubeLink}
                            >
                                <Youtube size={24} />
                                <span>Subscribe on YouTube</span>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className={styles.links}>
                        <h4 className={styles.linkTitle}>Quick Links</h4>
                        <ul className={styles.linkList}>
                            <li>
                                <button onClick={() => scrollToSection('home')}>Home</button>
                            </li>
                            <li>
                                <button onClick={() => scrollToSection('about')}>About Us</button>
                            </li>
                            <li>
                                <button onClick={() => scrollToSection('programs')}>Programs</button>
                            </li>
                            <li>
                                <button onClick={() => scrollToSection('contact')}>Contact</button>
                            </li>
                        </ul>
                    </div>

                    {/* Programs */}
                    <div className={styles.links}>
                        <h4 className={styles.linkTitle}>Our Programs</h4>
                        <ul className={styles.linkList}>
                            <li>Play Group (2-3.5 years)</li>
                            <li>Nursery (3-4 years)</li>
                            <li>Junior KG (4-5 years)</li>
                            <li>Senior KG (5-6 years)</li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className={styles.contactInfo}>
                        <h4 className={styles.linkTitle}>Contact Us</h4>
                        <ul className={styles.linkList}>
                            <li>
                                <a href="tel:9420201438">📞 9420201438</a>
                            </li>
                            <li>
                                <a href="tel:8329238279">📞 8329238279</a>
                            </li>
                            <li>
                                <a href="mailto:prathamsamrtkids@gmail.com">
                                    ✉️prathamsamrtkids@gmail.com
                                </a>
                            </li>
                            <li>🕐 Mon-Sat: 8:00 AM - 1:00 PM</li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className={styles.bottom}>
                    <p className={styles.copyright}>
                        © {currentYear} Pratham Smart Kids. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}
