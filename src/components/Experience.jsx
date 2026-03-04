import ScrollReveal from './ScrollReveal';
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi';
import './Experience.css';

export default function Experience() {
    return (
        <section id="experience" className="section">
            <div className="container">
                <ScrollReveal>
                    <div className="section-header">
                        <h2 className="section-title">Experience</h2>
                        <p className="section-subtitle">My professional journey</p>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={1}>
                    <div className="timeline">
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content glass-card">
                                <div className="exp-header">
                                    <div>
                                        <h3 className="exp-company">Infosys</h3>
                                        <p className="exp-role">AI Intern</p>
                                    </div>
                                    <div className="exp-meta">
                                        <span className="exp-date">
                                            <FiCalendar /> Aug 2025 – Present
                                        </span>
                                        <span className="exp-location">
                                            <FiMapPin /> Mahindra World City, Chennai
                                        </span>
                                    </div>
                                </div>
                                <ul className="exp-list">
                                    <li>Developed Python-based backend modules following clean coding practices.</li>
                                    <li>Worked with REST APIs and database-driven backend logic.</li>
                                    <li>Gained exposure to production-level software development workflows.</li>
                                </ul>
                                <div className="exp-tags">
                                    <span className="tag">Python</span>
                                    <span className="tag">REST APIs</span>
                                    <span className="tag">Backend</span>
                                    <span className="tag">Clean Code</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
