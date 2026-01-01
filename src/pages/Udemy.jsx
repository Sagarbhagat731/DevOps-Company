import { useState } from 'react';
import SEO from '../components/SEO';
import CourseCard from '../components/CourseCard';
import udemyData from '../data/udemy.json';
import './Pages.css';

const Udemy = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCourses = udemyData.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="page-container container">
            <SEO title="Udemy Courses" description="Premium Udemy courses for in-depth DevOps learning." />
            <h1 className="section-title">Udemy Premium Courses</h1>

            <div className="search-section">
                <input
                    type="text"
                    placeholder="Search courses..."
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
                    <div className="no-results">No courses found matching "{searchTerm}"</div>
                )}
            </div>
        </div>
    );
};

export default Udemy;
