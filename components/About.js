'use client'

import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { Award, Users, Heart, Target } from 'lucide-react'
import Image from 'next/image'
import { SITE_CONFIG } from '@/config/siteConfig'
import styles from './About.module.css'

const GALLERY_IMAGES = [
    { src: '/1.jpeg', caption: 'Annual Day' },
    { src: '/01.jpeg', caption: 'Academic Work' },
    { src: '/2.jpeg', caption: 'Palkhi Sohla' },
    { src: '/3.jpeg', caption: 'Dandiya Celebration' },
    { src: '/4.jpeg', caption: 'Story Time (Janmashtami)' },
    { src: '/5.jpeg', caption: 'Shivaji Jayanti Celebration' },
    { src: '/6.jpeg', caption: 'Outdoor Fun (Christmas)' },
    { src: '/7.jpeg', caption: 'Group Activity' },
    { src: '/8.jpeg', caption: 'Yoga & Meditation' },
    { src: '/9.jpeg', caption: 'Art & Craft (Green Day)' },
    { src: '/02.jpeg', caption: 'Drawing Class' },
    { src: '/03.jpeg', caption: 'Creative Play' },
]

const CORE_VALUES = [
    {
        icon: Heart,
        title: 'Nurturing Environment',
        description: 'Creating a safe and loving space for every child to grow and explore',
    },
    {
        icon: Users,
        title: 'Social Development',
        description: 'Building confidence and social skills through collaborative learning',
    },
    {
        icon: Target,
        title: 'Individual Attention',
        description: "Personalized care and teaching adapted to each child's unique needs",
    },
    {
        icon: Award,
        title: 'Quality Education',
        description: `Montessori-trained teachers with 12+ years of experience since ${SITE_CONFIG.yearEstablished}`,
    },
]

export default function About() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [visible, setVisible] = useState(true)
    const timeoutRef = useRef(null)

    useEffect(() => {
        const interval = setInterval(() => {
            setVisible(false)
            timeoutRef.current = setTimeout(() => {
                setCurrentIndex((prev) => (prev + 1) % GALLERY_IMAGES.length)
                setVisible(true)
            }, 400)
        }, 3500)

        return () => {
            clearInterval(interval)
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current)
            }
        }
    }, [])

    const handleDotClick = (i) => {
        if (i === currentIndex) return
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current)
        }
        setVisible(false)
        timeoutRef.current = setTimeout(() => {
            setCurrentIndex(i)
            setVisible(true)
        }, 300)
    }

    return (
        <section className={styles.about} id="about">
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className={styles.title}>About Our School</h2>
                    <p className={styles.subtitle}>
                        Nurturing young minds and building a strong educational foundation since {SITE_CONFIG.yearEstablished}
                    </p>
                </motion.div>

                <div className={styles.content}>
                    <motion.div
                        className={styles.textContent}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className={styles.sectionTitle}>Our Mission</h3>
                        <p className={styles.description}>
                            <strong>{SITE_CONFIG.tagline}.</strong> At {SITE_CONFIG.name}, we believe in providing quality preschool education that nurtures every child's potential. Founded by <strong>{SITE_CONFIG.founder}</strong> in {SITE_CONFIG.yearEstablished}, our school started as a part of the <strong>Pratham Education Foundation</strong>, dedicated to working for a better future of kids.
                        </p>
                        <p className={styles.description}>
                            Located in <strong>{SITE_CONFIG.address.street}, {SITE_CONFIG.address.area}, {SITE_CONFIG.address.city}</strong>, we offer a comprehensive curriculum focusing on social and emotional development, early literacy, math, problem-solving, physical development, and creativity.
                        </p>

                        <div className={styles.highlights}>
                            <div className={styles.highlight}>
                                <span className={styles.highlightNumber}>{SITE_CONFIG.yearEstablished}</span>
                                <span className={styles.highlightLabel}>Established</span>
                            </div>
                            <div className={styles.highlight}>
                                <span className={styles.highlightNumber}>3</span>
                                <span className={styles.highlightLabel}>Languages</span>
                            </div>
                            <div className={styles.highlight}>
                                <span className={styles.highlightNumber}>8AM-1PM</span>
                                <span className={styles.highlightLabel}>Working Hours</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className={styles.imageScroller}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className={styles.slideshow}>
                            <div
                                className={styles.imageCard}
                                style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.4s ease' }}
                            >
                                <Image
                                    src={GALLERY_IMAGES[currentIndex].src}
                                    alt={GALLERY_IMAGES[currentIndex].caption}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 550px"
                                    style={{ objectFit: 'cover' }}
                                />
                                <span className={styles.imageLabel}>
                                    {GALLERY_IMAGES[currentIndex].caption}
                                </span>
                            </div>
                            <div className={styles.dots}>
                                {GALLERY_IMAGES.map((img, i) => (
                                    <button
                                        key={i}
                                        type="button"
                                        className={`${styles.dot} ${i === currentIndex ? styles.dotActive : ''}`}
                                        onClick={() => handleDotClick(i)}
                                        aria-label={`Go to slide ${i + 1}: ${img.caption}`}
                                        aria-current={i === currentIndex ? 'true' : 'false'}
                                    />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className={styles.values}>
                    <h3 className={styles.valuesTitle}>Our Core Values</h3>
                    <div className={styles.valuesGrid}>
                        {CORE_VALUES.map((value, index) => (
                            <motion.div
                                key={index}
                                className={styles.valueCard}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                            >
                                <div className={styles.valueIcon}>
                                    <value.icon size={28} />
                                </div>
                                <h4 className={styles.valueTitle}>{value.title}</h4>
                                <p className={styles.valueDescription}>{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
