import { useState } from 'react';
import SEO from '../components/SEO';
import CourseCard from '../components/CourseCard';
import youtubeData from '../data/youtube.json';
import './Pages.css';

const YouTube = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCourses = youtubeData.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="page-container container">
            <SEO title="YouTube Courses" description="Free YouTube courses on DevOps, AWS, Terraform, and more." />
            <h1 className="section-title">YouTube Content</h1>

            <div className="search-section">
                <input
                    type="text"
                    placeholder="Search by title or category (e.g. DevOps, AWS)..."
                    className="search-input"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="grid-layout">
                {filteredCourses.length > 0 ? (
                    filteredCourses.map(course => (
                        <CourseCard key={course.id} {...course} />
                    ))
                ) : (
                    <div className="no-results">No videos found matching "{searchTerm}"</div>
                )}
            </div>
        </div>
    );
};

export default YouTube;
