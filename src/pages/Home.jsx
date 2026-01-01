import { ArrowRight, Terminal, Cloud, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import CourseCard from '../components/CourseCard';
import youtubeData from '../data/youtube.json';
import './Home.css';

const Home = () => {
    const featuredCourses = youtubeData.slice(0, 3);

    return (
        <div className="home-page">
            <SEO title="Home" description="Master DevOps & Cloud Engineering with free tutorials and premium courses." />
            <section className="hero">
                <div className="container hero-container">
                    <div className="hero-content">
                        <h1>Master DevOps & Cloud Engineering</h1>
                        <p>
                            Free, high-quality training to help you crack the interview and excel in your career.
                            From Linux to Kubernetes, we cover it all.
                        </p>
                        <div className="hero-actions">
                            <Link to="/youtube" className="btn btn-primary">
                                Start Learning <ArrowRight size={20} />
                            </Link>
                            <Link to="/udemy" className="btn btn-outline">
                                Premium Courses
                            </Link>
                        </div>
                    </div>
                    <div className="hero-image">
                        {/* Abstract visual representation of DevOps */}
                        <div className="tech-stack-visual">
                            <div className="tech-icon floating-1"><Cloud size={40} /></div>
                            <div className="tech-icon floating-2"><Terminal size={40} /></div>
                            <div className="tech-icon floating-3"><Shield size={40} /></div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="features container">
                <div className="feature-item">
                    <h2>Real-World Projects</h2>
                    <p>Learn by doing with production-grade scenarios.</p>
                </div>
                <div className="feature-item">
                    <h2>Interview Prep</h2>
                    <p>Curated questions to help you clear rounds confidently.</p>
                </div>
                <div className="feature-item">
                    <h2>Community Driven</h2>
                    <p>Join thousands of engineers learning together.</p>
                </div>
            </section>

            <section className="featured-section container">
                <h2 className="section-title">Featured content</h2>
                <div className="grid-layout">
                    {featuredCourses.map(course => (
                        <CourseCard
                            key={course.id}
                            {...course}
                        />
                    ))}
                </div>
                <div className="view-all-container">
                    <Link to="/youtube" className="btn btn-outline">View All Courses</Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
