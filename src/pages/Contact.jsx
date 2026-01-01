import { Send } from 'lucide-react';
import SEO from '../components/SEO';
import './Pages.css';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for reaching out! This is a demo form.');
    };

    return (
        <div className="page-container container">
            <SEO title="Contact Me" description="Get in touch for training, consulting, or freelance work." />
            <h1 className="section-title">Contact Me</h1>

            <div className="contact-wrapper">
                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" className="form-input" placeholder="Your Name" required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" className="form-input" placeholder="your@email.com" required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea id="message" className="form-textarea" placeholder="How can I help you?" required></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                        Send Message <Send size={18} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Contact;
