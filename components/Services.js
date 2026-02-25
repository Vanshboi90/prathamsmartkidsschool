'use client'

import { motion } from 'framer-motion'
import { Baby, BookOpen, Users, Heart } from 'lucide-react'
import styles from './Services.module.css'

export default function Services() {
    const services = [
        {
            icon: Baby,
            title: 'Play Group',
            age: '2 - 3.5 years',
            description: 'Introduction to social skills, sensory play, and early learning activities in a nurturing environment.',
            color: '#A7D8F0'
        },
        {
            icon: BookOpen,
            title: 'Nursery',
            age: '3 - 4 years',
            description: 'Foundation in language, numbers, and creativity through play-based learning methods.',
            color: '#FFD966'
        },
        {
            icon: Users,
            title: 'Junior KG',
            age: '4 - 5 years',
            description: 'Structured learning in Math, English, and GK with focus on cognitive development.',
            color: '#B7E4C7'
        },
        {
            icon: Heart,
            title: 'Senior KG',
            age: '5 - 6 years',
            description: 'Advanced preparation for primary school with comprehensive curriculum and life skills.',
            color: '#FFB5A7'
        }
    ]

    return (
        <section className={styles.services} id="programs">
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className={styles.title}>Our Programs</h2>
                    <p className={styles.subtitle}>
                        Comprehensive preschool programs designed for children aged 2-6 years
                    </p>
                </motion.div>

                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className={styles.card}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            whileHover={{ y: -8 }}
                        >
                            <div
                                className={styles.iconWrapper}
                                style={{ backgroundColor: service.color }}
                            >
                                <service.icon size={32} className={styles.icon} />
                            </div>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <p className={styles.age}>{service.age}</p>
                            <p className={styles.description}>{service.description}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    className={styles.features}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                >
                    <div className={styles.feature}>
                        <div className={styles.featureIcon}>📚</div>
                        <p>Montessori-Trained Teachers</p>
                    </div>
                    <div className={styles.feature}>
                        <div className={styles.featureIcon}>🌍</div>
                        <p>English, Hindi & Marathi</p>
                    </div>
                    <div className={styles.feature}>
                        <div className={styles.featureIcon}>⚽</div>
                        <p>Weekly Sports Sessions</p>
                    </div>
                    <div className={styles.feature}>
                        <div className={styles.featureIcon}>🎭</div>
                        <p>Annual Events & Functions</p>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
