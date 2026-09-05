'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Award, Users, Heart, Target } from 'lucide-react'
import styles from './About.module.css'
import Image from 'next/image'

export default function About() {
    const images = [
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

    const [currentIndex, setCurrentIndex] = useState(0)
    const [visible, setVisible] = useState(true)

    useEffect(() => {
        const interval = setInterval(() => {
            setVisible(false)
            setTimeout(() => {
                setCurrentIndex(prev => (prev + 1) % images.length)
                setVisible(true)
            }, 400)
        }, 3000)
        // eslint-disable-next-line react-hooks/exhaustive-deps
        return () => clearInterval(interval)
    }, [])

    const values = [
        {
            icon: Heart,
            title: 'Nurturing Environment',
            description: 'Creating a safe and loving space for every child to grow and explore'
        },
        {
            icon: Users,
            title: 'Social Development',
            description: 'Building confidence and social skills through collaborative learning'
        },
        {
            icon: Target,
            title: 'Individual Attention',
            description: "Personalized care and teaching adapted to each child's unique needs"
        },
        {
            icon: Award,
            title: 'Quality Education',
            description: 'Montessori-trained teachers with 12+ years of experience since 2012'
        }
    ]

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
                    <h2 className={styles.title}>About Pratham Smart Kids</h2>
                    <p className={styles.subtitle}>
                        Building brighter futures since 2012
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
                            <strong>Education for everyone.</strong> At Pratham Smart Kids, we believe in providing quality preschool education that nurtures every child's potential. Founded by <strong>Kamal Sunil Bhume</strong> in 2012, our school started as a part of the <strong>Pratham Education Foundation</strong>, dedicated to working for a better future of kids.
                        </p>
                        <p className={styles.description}>
                            Located in <strong>Shri Krishna Park, Sant Tukaram Nagar, Bhosari, Pune</strong>, we offer a comprehensive curriculum focusing on social and emotional development, early literacy, math, problem-solving, physical development, and creativity.
                        </p>

                        <div className={styles.highlights}>
                            <div className={styles.highlight}>
                                <span className={styles.highlightNumber}>2012</span>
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
                                    src={images[currentIndex].src}
                                    alt={images[currentIndex].caption}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                                <span
                                    className={styles.imageLabel}
                                >
                                    {images[currentIndex].caption}
                                </span>
                            </div>
                            <div className={styles.dots}>
                                {images.map((_, i) => (
                                    <button
                                        key={i}
                                        className={`${styles.dot} ${i === currentIndex ? styles.dotActive : ''}`}
                                        onClick={() => {
                                            setVisible(false)
                                            setTimeout(() => {
                                                setCurrentIndex(i)
                                                setVisible(true)
                                            }, 400)
                                        }}
                                        aria-label={`Go to photo ${i + 1}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className={styles.values}>
                    <h3 className={styles.valuesTitle}>Our Core Values</h3>
                    <div className={styles.valuesGrid}>
                        {values.map((value, index) => (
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
