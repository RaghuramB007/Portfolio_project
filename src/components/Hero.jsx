import { useEffect, useState } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';
import './Hero.css';

const roles = ['Software Developer', 'Frontend Developer', 'React Developer', 'Python Developer'];

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentRole = roles[roleIndex];
        let timeout;

        if (!isDeleting && text === currentRole) {
            timeout = setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && text === '') {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
        } else {
            timeout = setTimeout(() => {
                setText(currentRole.substring(0, isDeleting ? text.length - 1 : text.length + 1));
            }, isDeleting ? 50 : 100);
        }

        return () => clearTimeout(timeout);
    }, [text, isDeleting, roleIndex]);

    return (
        <section id="hero" className="hero section">
            <div className="hero-bg-glow"></div>
            <div className="container hero-container">
                <div className="hero-content">
                    <p className="hero-greeting">Hi there, I'm</p>
                    <h1 className="hero-name">
                        Raghuram <span className="gradient-text">B</span>
                    </h1>
                    <div className="hero-role">
                        <span className="role-text">{text}</span>
                        <span className="cursor">|</span>
                    </div>
                    <p className="hero-desc">
                        Software Developer with strong skills in building responsive, user-friendly
                        web applications. Passionate about delivering high-quality interfaces.
                    </p>
                    <div className="hero-buttons">
                        <a href="#contact" className="btn btn-primary">
                            <FiMail /> Contact Me
                        </a>
                        <a href="#projects" className="btn btn-outline">
                            <FiDownload /> View Projects
                        </a>
                    </div>
                    <div className="hero-socials">
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <FiLinkedin />
                        </a>
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            <FiGithub />
                        </a>
                        <a href="mailto:raghu.rb0007@gmail.com" aria-label="Email">
                            <FiMail />
                        </a>
                    </div>
                </div>
                <div className="hero-image">
                    <div className="image-wrapper">
                        <div className="image-glow"></div>
                        <img src="/profile.png" alt="Raghuram B" />
                        <div className="image-ring"></div>
                    </div>
                    <div className="floating-badge badge-1">
                        <span className="badge-icon">⚛️</span>
                        <span>React</span>
                    </div>
                    <div className="floating-badge badge-2">
                        <span className="badge-icon">🐍</span>
                        <span>Python</span>
                    </div>
                    <div className="floating-badge badge-3">
                        <span className="badge-icon">🗄️</span>
                        <span>PostgreSQL</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
