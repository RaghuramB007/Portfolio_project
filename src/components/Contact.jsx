import ScrollReveal from './ScrollReveal';
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, FiHeart } from 'react-icons/fi';
import './Contact.css';

export default function Contact() {
    return (
        <section id="contact" className="section">
            <div className="container">
                <ScrollReveal>
                    <div className="section-header">
                        <h2 className="section-title">Get In Touch</h2>
                        <p className="section-subtitle">Feel free to reach out!</p>
                    </div>
                </ScrollReveal>

                <div className="contact-grid">
                    <ScrollReveal delay={1}>
                        <a href="mailto:raghu.rb0007@gmail.com" className="contact-card glass-card">
                            <div className="contact-icon-wrap">
                                <FiMail />
                            </div>
                            <h3>Email</h3>
                            <p>raghu.rb0007@gmail.com</p>
                        </a>
                    </ScrollReveal>

                    <ScrollReveal delay={2}>
                        <a href="tel:+919344225516" className="contact-card glass-card">
                            <div className="contact-icon-wrap">
                                <FiPhone />
                            </div>
                            <h3>Phone</h3>
                            <p>+91 9344225516</p>
                        </a>
                    </ScrollReveal>

                    <ScrollReveal delay={3}>
                        <div className="contact-card glass-card">
                            <div className="contact-icon-wrap">
                                <FiMapPin />
                            </div>
                            <h3>Location</h3>
                            <p>Adambakkam, Chennai 600088</p>
                        </div>
                    </ScrollReveal>
                </div>

                <ScrollReveal delay={4}>
                    <div className="contact-socials">
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link glass-card" aria-label="LinkedIn">
                            <FiLinkedin />
                            <span>LinkedIn</span>
                        </a>
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link glass-card" aria-label="GitHub">
                            <FiGithub />
                            <span>GitHub</span>
                        </a>
                    </div>
                </ScrollReveal>
            </div>

            <footer className="footer">
                <p>
                    © 2025 Raghuram B. Made with <FiHeart className="heart-icon" /> using React
                </p>
            </footer>
        </section>
    );
}
