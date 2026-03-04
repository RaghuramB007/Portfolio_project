import ScrollReveal from './ScrollReveal';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import './Projects.css';

const projects = [
    {
        title: 'Portfolio Website',
        description:
            'Designed and developed a personal portfolio website showcasing projects, skills, and certifications. Implemented a dark/light mode toggle and smooth scrolling.',
        tech: ['React.js', 'Material UI', 'CSS3'],
        icon: '🌐',
    },
    {
        title: 'College Enquiry Virtual Assistant',
        description:
            'Developed a chatbot using Machine Learning and NLP to automate college admission queries, fees structure and FAQs.',
        tech: ['Python Flask', 'HTML', 'CSS', 'JavaScript', 'JSON', 'NLP'],
        icon: '🤖',
    },
];

export default function Projects() {
    return (
        <section id="projects" className="section">
            <div className="container">
                <ScrollReveal>
                    <div className="section-header">
                        <h2 className="section-title">Projects</h2>
                        <p className="section-subtitle">Things I've built</p>
                    </div>
                </ScrollReveal>

                <div className="projects-grid">
                    {projects.map((project, i) => (
                        <ScrollReveal key={project.title} delay={i + 1}>
                            <div className="project-card glass-card">
                                <div className="project-icon">{project.icon}</div>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-desc">{project.description}</p>
                                <div className="project-tech">
                                    {project.tech.map(t => (
                                        <span className="tag" key={t}>{t}</span>
                                    ))}
                                </div>
                                <div className="project-links">
                                    <a href="#" className="project-link" aria-label="View project">
                                        <FiExternalLink /> Live Demo
                                    </a>
                                    <a href="#" className="project-link" aria-label="View source">
                                        <FiGithub /> Source
                                    </a>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
