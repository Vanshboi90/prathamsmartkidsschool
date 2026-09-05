'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import styles from './Navbar.module.css'

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollToSection = (e, id) => {
        if (e) {
            e.preventDefault()
            e.stopPropagation()
        }

        // Close menu immediately
        setIsOpen(false)

        // Check if we are on another page (like /terms or /privacy)
        if (typeof window !== 'undefined' && window.location.pathname !== '/') {
            window.location.href = `/#${id}`
            return
        }

        // Small delay to let menu close animation start
        setTimeout(() => {
            const element = document.getElementById(id)
            if (element) {
                const navbarHeight = 80
                const elementPosition = element.offsetTop
                const offsetPosition = elementPosition - navbarHeight

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                })
            }
        }, 100)
    }

    const navLinks = [
        { name: 'Home', id: 'home' },
        { name: 'About Us', id: 'about' },
        { name: 'Programs', id: 'programs' },
        { name: 'Contact', id: 'contact' },
        { name: 'Socials', id: 'footer' },
    ]

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                {/* Logo */}
                <Link href="/" className={styles.logo} aria-label="Pratham Smart Kids Home">
                    <Image
                        src="/logo1.png"
                        alt="Pratham Smart Kids Logo"
                        width={45}
                        height={45}
                        className={styles.logoImage}
                        priority
                    />
                    <div className={styles.logoTextGroup}>
                        <span className={styles.logoText}>Pratham Smart Kids</span>
                        <span className={styles.logoSubtext}>Education for everyone</span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <ul className={styles.navLinks}>
                    {navLinks.map((link) => (
                        <li key={link.id}>
                            <button
                                type="button"
                                onClick={(e) => scrollToSection(e, link.id)}
                                className={styles.navLink}
                            >
                                {link.name}
                            </button>
                        </li>
                    ))}
                </ul>

                {/* CTA Button */}
                <a href="tel:9420201438" className={styles.ctaButton}>
                    <Phone size={18} />
                    <span>Call Now</span>
                </a>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    className={styles.menuToggle}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className={styles.mobileMenu}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <ul className={styles.mobileNavLinks}>
                            {navLinks.map((link, index) => (
                                <motion.li
                                    key={link.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <button
                                        type="button"
                                        onClick={(e) => scrollToSection(e, link.id)}
                                        className={styles.mobileNavLink}
                                    >
                                        {link.name}
                                    </button>
                                </motion.li>
                            ))}
                            <motion.li
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: navLinks.length * 0.1 }}
                            >
                                <a href="tel:9420201438" className={styles.mobileCtaButton}>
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
