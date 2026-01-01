import { Github, Linkedin, Twitter, Youtube } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-content">
                    <div className="footer-logo">
                        <h3>DevOpsPortal</h3>
                        <p>Master Cloud & DevOps with comprehensive guides and courses.</p>
                    </div>
                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="/youtube">YouTube</a></li>
                            <li><a href="/udemy">Udemy</a></li>
                            <li><a href="/freelance">Projects</a></li>
                            <li><a href="/contact">Contact</a></li>
                        </ul>
                    </div>
                    <div className="footer-socials">
                        <h4>Connect</h4>
                        <div className="social-icons">
                            <a href="https://github.com" target="_blank" rel="noreferrer"><Github size={20} /></a>
                            <a href="https://linkedin.com" target="_blank" rel="noreferrer"><Linkedin size={20} /></a>
                            <a href="https://twitter.com" target="_blank" rel="noreferrer"><Twitter size={20} /></a>
                            <a href="https://youtube.com" target="_blank" rel="noreferrer"><Youtube size={20} /></a>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} DevOpsPortal. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
