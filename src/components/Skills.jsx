import ScrollReveal from './ScrollReveal';
import { FiCode, FiDatabase, FiGitBranch, FiLayout } from 'react-icons/fi';
import { FaPython, FaJs, FaReact, FaHtml5, FaCss3Alt, FaGithub, FaGitAlt } from 'react-icons/fa';
import { SiPostgresql } from 'react-icons/si';
import './Skills.css';

const skillCategories = [
    {
        title: 'Programming Languages',
        icon: <FiCode />,
        skills: [
            { name: 'Python', icon: <FaPython />, level: 85 },
            { name: 'JavaScript', icon: <FaJs />, level: 70 },
        ],
    },
    {
        title: 'Frontend',
        icon: <FiLayout />,
        skills: [
            { name: 'React', icon: <FaReact />, level: 75 },
            { name: 'HTML', icon: <FaHtml5 />, level: 90 },
            { name: 'CSS', icon: <FaCss3Alt />, level: 85 },
        ],
    },
    {
        title: 'Database',
        icon: <FiDatabase />,
        skills: [
            { name: 'PostgreSQL', icon: <SiPostgresql />, level: 70 },
        ],
    },
    {
        title: 'Version Control',
        icon: <FiGitBranch />,
        skills: [
            { name: 'Git', icon: <FaGitAlt />, level: 80 },
            { name: 'GitHub', icon: <FaGithub />, level: 80 },
        ],
    },
];

export default function Skills() {
    return (
        <section id="skills" className="section">
            <div className="container">
                <ScrollReveal>
                    <div className="section-header">
                        <h2 className="section-title">Technical Skills</h2>
                        <p className="section-subtitle">Technologies I work with</p>
                    </div>
                </ScrollReveal>

                <div className="skills-grid">
                    {skillCategories.map((cat, i) => (
                        <ScrollReveal key={cat.title} delay={i + 1}>
                            <div className="skill-category glass-card">
                                <div className="skill-cat-header">
                                    <span className="skill-cat-icon">{cat.icon}</span>
                                    <h3 className="skill-cat-title">{cat.title}</h3>
                                </div>
                                <div className="skill-list">
                                    {cat.skills.map(skill => (
                                        <div key={skill.name} className="skill-item">
                                            <div className="skill-info">
                                                <span className="skill-icon">{skill.icon}</span>
                                                <span className="skill-name">{skill.name}</span>
                                                <span className="skill-percent">{skill.level}%</span>
                                            </div>
                                            <div className="skill-bar">
                                                <div
                                                    className="skill-fill"
                                                    style={{ '--fill-width': `${skill.level}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
