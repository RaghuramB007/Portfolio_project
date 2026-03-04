import ScrollReveal from './ScrollReveal';
import { FiAward, FiCalendar, FiExternalLink } from 'react-icons/fi';
import './Certificates.css';

const certificates = [
    {
        title: 'React Fullstack Developer Course',
        issuer: 'Educampus Technologies',
        icon: '⚛️',
    },
];

export default function Certificates() {
    return (
        <section id="certificates" className="section">
            <div className="container">
                <ScrollReveal>
                    <div className="section-header">
                        <h2 className="section-title">Certificates</h2>
                        <p className="section-subtitle">Professional certifications</p>
                    </div>
                </ScrollReveal>

                <div className="cert-grid">
                    {certificates.map((cert, i) => (
                        <ScrollReveal key={cert.title} delay={i + 1}>
                            <div className="cert-card glass-card">
                                <div className="cert-badge">{cert.icon}</div>
                                <div className="cert-info">
                                    <h3 className="cert-title">{cert.title}</h3>
                                    <p className="cert-issuer">
                                        <FiAward /> {cert.issuer}
                                    </p>
                                </div>
                                <div className="cert-verified">
                                    <span className="verified-badge">✓ Verified</span>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
