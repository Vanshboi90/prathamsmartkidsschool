'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, MessageCircle, Send, Clock } from 'lucide-react'
import styles from './Contact.module.css'

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        program: '',
        message: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitStatus, setSubmitStatus] = useState(null) // 'success' | 'error' | null

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        setSubmitStatus(null)

        try {
            const googleSheetsUrl = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_URL

            if (!googleSheetsUrl) {
                throw new Error('Google Sheets URL not configured')
            }

            // Send data to Google Sheets
            const response = await fetch(googleSheetsUrl, {
                method: 'POST',
                mode: 'no-cors', // Google Apps Script requires no-cors
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    phone: formData.phone,
                    email: formData.email,
                    program: formData.program,
                    message: formData.message
                })
            })

            // With no-cors, we can't read the response, so we assume success
            console.log('Form submitted successfully:', formData)
            setSubmitStatus('success')
            alert('Thank you for your inquiry! We will contact you soon.')

            // Reset form
            setFormData({ name: '', phone: '', email: '', program: '', message: '' })

        } catch (error) {
            console.error('Error submitting form:', error)
            setSubmitStatus('error')
            alert('Sorry, there was an error submitting your inquiry. Please try calling us directly.')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    return (
        <section className={styles.contact} id="contact">
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className={styles.title}>Get in Touch</h2>
                    <p className={styles.subtitle}>
                        Have questions or interested in admissions? Send us an enquiry below!
                    </p>
                </motion.div>

                <div className={styles.content}>
                    {/* Contact Info */}
                    <motion.div
                        className={styles.info}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className={styles.infoTitle}>Contact Information</h3>

                        <div className={styles.infoItems}>
                            <div className={styles.infoItem}>
                                <div className={styles.infoIcon}>
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <a href="https://maps.app.goo.gl/3TgCmfMgrPNbLdvU8" target="_blank" rel="noopener noreferrer">
                                        <h4>Address</h4>
                                        <p>Shri Krishna Park, Sant Tukaram Nagar,<br />Bhosari, Pune - 411039</p>
                                        <p className={styles.landmark}>Opposite Aggarwal Traders</p>
                                    </a>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <div className={styles.infoIcon}>
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4>Phone</h4>
                                    <p><a href="tel:9420201438">9420201438</a></p>
                                    <p><a href="tel:8329238279">8329238279</a></p>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <div className={styles.infoIcon}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4>Email</h4>
                                    <p><a href="mailto:prathamsamrtkids@gmail.com">prathamsamrtkids@gmail.com</a></p>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <div className={styles.infoIcon}>
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h4>Working Hours</h4>
                                    <p>Monday - Saturday<br />8:00 AM - 1:00 PM</p>
                                </div>
                            </div>
                        </div>

                        {/* Quick Action Buttons */}
                        <div className={styles.quickActions}>
                            <a
                                href="https://wa.me/919420201438?text=Hi,%20I%20would%20like%20to%20know%20more%20about%20admissions%20at%20Pratham%20Smart%20Kids"
                                className={styles.whatsappBtn}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <MessageCircle size={20} />
                                <span>WhatsApp</span>
                            </a>
                            <a href="tel:9420201438" className={styles.callBtn}>
                                <Phone size={20} />
                                <span>Call Now</span>
                            </a>
                        </div>

                        {/* Map Embed */}
                        <div className={styles.map}>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7561.603668440063!2d73.86397294723974!3d18.627980907241344!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c7a63326c639%3A0x211df46378dec163!2sPratham%20Smart%20Kids%20School!5e0!3m2!1sen!2sin!4v1768901540767!5m2!1sen!2sin"
                                width="100%"
                                height="350"
                                style={{ border: 0, borderRadius: 'var(--radius-md)' }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Pratham Smart Kids Location"
                            ></iframe>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        className={styles.formWrapper}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <form className={styles.form} onSubmit={handleSubmit}>
                            <h3 className={styles.formTitle}>Admission Enquiry Form</h3>

                            <div className={styles.formGroup}>
                                <label htmlFor="name">Parent/Guardian Name *</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. Rahul Sharma"
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="phone">Phone Number *</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. 9876543210"
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="email">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="e.g. parent@gmail.com"
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="program">Program of Interest *</label>
                                <select
                                    id="program"
                                    name="program"
                                    value={formData.program}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select a program</option>
                                    <option value="playgroup">Play Group (2-3.5 years)</option>
                                    <option value="nursery">Nursery (3-4 years)</option>
                                    <option value="jrkg">Junior KG (4-5 years)</option>
                                    <option value="srkg">Senior KG (5-6 years)</option>
                                </select>
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="4"
                                    placeholder="Tell us about your child or any questions regarding admissions..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className={styles.submitBtn}
                                disabled={isSubmitting}
                            >
                                <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                                <Send size={18} />
                            </button>

                            <p style={{ fontSize: '0.82rem', color: 'var(--color-text-light)', marginTop: '0.75rem', textAlign: 'center' }}>
                                By submitting, you agree to our <a href="/terms" style={{ textDecoration: 'underline' }}>Terms</a> &amp; <a href="/privacy" style={{ textDecoration: 'underline' }}>Privacy Policy</a>.
                            </p>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
