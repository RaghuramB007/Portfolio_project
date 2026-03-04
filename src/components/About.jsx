import ScrollReveal from './ScrollReveal';
import { FiCode, FiUser, FiMapPin } from 'react-icons/fi';
import './About.css';

export default function About() {
    return (
        <section id="about" className="section">
            <div className="container">
                <ScrollReveal>
                    <div className="section-header">
                        <h2 className="section-title">About Me</h2>
                        <p className="section-subtitle">Get to know me better</p>
                    </div>
                </ScrollReveal>

                <div className="about-grid">
                    <ScrollReveal delay={1}>
                        <div className="about-text">
                            <p>
                                Software Developer with strong skills in building responsive, user-friendly
                                web applications. Passionate about delivering high-quality interfaces and
                                continuously learning new technologies.
                            </p>
                            <p>
                                I specialize in creating modern web experiences using React, Python, and
                                PostgreSQL. My approach combines clean code practices with intuitive design
                                to build applications that users love.
                            </p>
                            <div className="about-highlights">
                                <div className="highlight-item">
                                    <FiMapPin className="highlight-icon" />
                                    <div>
                                        <span className="highlight-label">Location</span>
                                        <span className="highlight-value">Chennai, India</span>
                                    </div>
                                </div>
                                <div className="highlight-item">
                                    <FiCode className="highlight-icon" />
                                    <div>
                                        <span className="highlight-label">Specialization</span>
                                        <span className="highlight-value">Web Development</span>
                                    </div>
                                </div>
                                <div className="highlight-item">
                                    <FiUser className="highlight-icon" />
                                    <div>
                                        <span className="highlight-label">Experience</span>
                                        <span className="highlight-value">AI Intern @ Infosys</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={2}>
                        <div className="about-stats">
                            <div className="stat-card glass-card">
                                <span className="stat-number">2+</span>
                                <span className="stat-label">Projects Completed</span>
                            </div>
                            <div className="stat-card glass-card">
                                <span className="stat-number">5+</span>
                                <span className="stat-label">Technologies</span>
                            </div>
                            <div className="stat-card glass-card">
                                <span className="stat-number">1</span>
                                <span className="stat-label">Certification</span>
                            </div>
                            <div className="stat-card glass-card">
                                <span className="stat-number">M.Sc</span>
                                <span className="stat-label">Computer Science</span>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}
