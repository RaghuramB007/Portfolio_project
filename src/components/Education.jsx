import ScrollReveal from './ScrollReveal';
import { FiBookOpen, FiAward, FiCalendar, FiMapPin } from 'react-icons/fi';
import './Education.css';

const education = [
    {
        degree: 'M.Sc Computer Science',
        university: 'Vels University of Science, Technology and Advanced Studies (VISTAS)',
        location: 'Chennai',
        period: 'Sep 2023 – May 2025',
        cgpa: '7.3',
        icon: <FiAward />,
    },
    {
        degree: 'B.C.A',
        university: 'Madras University — Guru Nanak College',
        location: 'Velachery, Chennai',
        period: 'Aug 2020 – Apr 2023',
        cgpa: '7.5',
        icon: <FiBookOpen />,
    },
];

export default function Education() {
    return (
        <section id="education" className="section">
            <div className="container">
                <ScrollReveal>
                    <div className="section-header">
                        <h2 className="section-title">Education</h2>
                        <p className="section-subtitle">My academic background</p>
                    </div>
                </ScrollReveal>

                <div className="edu-grid">
                    {education.map((edu, i) => (
                        <ScrollReveal key={edu.degree} delay={i + 1}>
                            <div className="edu-card glass-card">
                                <div className="edu-icon-wrap">{edu.icon}</div>
                                <h3 className="edu-degree">{edu.degree}</h3>
                                <p className="edu-university">{edu.university}</p>
                                <div className="edu-details">
                                    <span><FiCalendar /> {edu.period}</span>
                                    <span><FiMapPin /> {edu.location}</span>
                                </div>
                                <div className="edu-cgpa">
                                    <span className="cgpa-label">CGPA</span>
                                    <span className="cgpa-value">{edu.cgpa}</span>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
