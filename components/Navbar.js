'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { SITE_CONFIG } from '@/config/siteConfig'
import { scrollToSection } from '@/utils/scroll'
import styles from './Navbar.module.css'

const NAV_LINKS = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Programs', id: 'programs' },
    { name: 'Contact', id: 'contact' },
    { name: 'Socials', id: 'footer' },
]

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleNavClick = (e, id) => {
        if (e) {
            e.preventDefault()
            e.stopPropagation()
        }
        scrollToSection(id, {
            offset: 80,
            onStart: () => setIsOpen(false),
        })
    }

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                {/* Logo */}
                <Link href="/" className={styles.logo} aria-label={`${SITE_CONFIG.name} Home`}>
                    <Image
                        src="/logo1.png"
                        alt={`${SITE_CONFIG.name} Logo`}
                        width={45}
                        height={45}
                        className={styles.logoImage}
                        priority
                    />
                    <div className={styles.logoTextGroup}>
                        <span className={styles.logoText}>{SITE_CONFIG.name}</span>
                        <span className={styles.logoSubtext}>{SITE_CONFIG.tagline}</span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <ul className={styles.navLinks}>
                    {NAV_LINKS.map((link) => (
                        <li key={link.id}>
                            <button
                                type="button"
                                onClick={(e) => handleNavClick(e, link.id)}
                                className={styles.navLink}
                            >
                                {link.name}
                            </button>
                        </li>
                    ))}
                </ul>

                {/* CTA Button */}
                <a href={`tel:${SITE_CONFIG.phone.primary}`} className={styles.ctaButton}>
                    <Phone size={18} />
                    <span>Call Now</span>
                </a>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    className={styles.menuToggle}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id="mobile-menu"
                        className={styles.mobileMenu}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <ul className={styles.mobileNavLinks}>
                            {NAV_LINKS.map((link, index) => (
                                <motion.li
                                    key={link.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <button
                                        type="button"
                                        onClick={(e) => handleNavClick(e, link.id)}
                                        className={styles.mobileNavLink}
                                    >
                                        {link.name}
                                    </button>
                                </motion.li>
                            ))}
                            <motion.li
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: NAV_LINKS.length * 0.1 }}
                            >
                                <a href={`tel:${SITE_CONFIG.phone.primary}`} className={styles.mobileCtaButton}>
                                    <Phone size={18} />
                                    <span>Call Now</span>
                                </a>
                            </motion.li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}

