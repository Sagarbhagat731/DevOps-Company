import SEO from '../components/SEO';
import freelanceData from '../data/freelance.json';
import './Pages.css';

const Freelance = () => {
    // Reusing the same grid layout, but adapting the card manually or reusing CourseCard slightly modified
    // Since CourseCard takes generic props like title, description, thumbnail (as image), it works well.
    // I'll map freelance data to expected props.

    return (
        <div className="page-container container">
            <SEO title="Freelance Projects" description="Portfolio of real-world DevOps and Cloud projects." />
            <h1 className="section-title">Freelance Projects</h1>
            <p style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--text-secondary)' }}>
                A collection of real-world freelance projects delivered to clients.
            </p>

            <div className="grid-layout">
                {freelanceData.map(project => (
                    // We map 'image' to 'thumbnail' and pass techStack as category or part of description
                    // Or we can just pass it as is if CourseCard supports it, but it doesn't.
                    // I will format the description to include Tech Stack to fit the CourseCard component reusability.
                    <div className="course-card" key={project.id} style={{ display: 'flex', flexDirection: 'column' }}>
                        <div className="card-image">
                            <img src={project.image} alt={project.title} />
                            <span className="category-tag">{project.status}</span>
                        </div>
                        <div className="card-content">
                            <h3 className="card-title">{project.title}</h3>
                            <p className="card-description" style={{ marginBottom: '1rem' }}>{project.description}</p>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <strong style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}>Tech Stack:</strong>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                                    {project.techStack.map(tech => (
                                        <span key={tech} style={{
                                            background: 'var(--bg-primary)',
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '1rem',
                                            fontSize: '0.8rem',
                                            border: '1px solid var(--border-color)',
                                            color: 'var(--text-secondary)'
                                        }}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Freelance;
