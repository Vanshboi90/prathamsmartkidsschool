'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Calendar } from 'lucide-react'
import styles from './Hero.module.css'

export default function Hero() {
    const scrollToContact = () => {
        const element = document.getElementById('contact')
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    const scrollToAbout = () => {
        const element = document.getElementById('about')
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <section className={styles.hero} id="home">
            <div className={styles.overlay}></div>
            <div className={styles.container}>
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        className={styles.badge}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                    >
                        <Calendar size={16} />
                        <span>Admissions Open</span>
                    </motion.div>

                    <motion.h1
                        className={styles.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                    >
                        Welcome to <span className={styles.highlight}>Pratham Smart Kids</span>
                    </motion.h1>

                    <motion.p
                        className={styles.subtitle}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                    >
                        Education for everyone. Building brighter futures for children aged 2-6 years in Bhosari, Pune.
                    </motion.p>

                    <motion.div
                        className={styles.ctaButtons}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                    >
                        <button onClick={scrollToContact} className={styles.primaryBtn} aria-label="Enquire Now about preschool admissions">
                            <span>Enquire Now</span>
                            <ArrowRight size={20} />
                        </button>
                        <button onClick={scrollToAbout} className={styles.secondaryBtn}>
                            Learn More
                        </button>
                    </motion.div>

                    <motion.div
                        className={styles.info}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 0.8 }}
                    >
                        <div className={styles.infoItem}>
                            <span className={styles.infoNumber}>12+</span>
                            <span className={styles.infoLabel}>Years Experience</span>
                        </div>
                        <div className={styles.divider}></div>
                        <div className={styles.infoItem}>
                            <span className={styles.infoNumber}>4</span>
                            <span className={styles.infoLabel}>Programs Offered</span>
                        </div>
                        <div className={styles.divider}></div>
                        <div className={styles.infoItem}>
                            <span className={styles.infoNumber}>100%</span>
                            <span className={styles.infoLabel}>Parent Satisfaction</span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Floating shapes decoration */}
            <div className={styles.shapes}>
                <motion.div
                    className={`${styles.shape} ${styles.circle}`}
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 360],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                ></motion.div>
                <motion.div
                    className={`${styles.shape} ${styles.square}`}
                    animate={{
                        y: [0, 20, 0],
                        rotate: [0, -360],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                ></motion.div>
                <motion.div
                    className={`${styles.shape} ${styles.triangle}`}
                    animate={{
                        y: [0, -15, 0],
                        x: [0, 10, 0],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                ></motion.div>
            </div>
        </section>
    )
}
