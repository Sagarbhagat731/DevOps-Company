import { ExternalLink, Star } from 'lucide-react';
import './CourseCard.css';

const CourseCard = ({ title, thumbnail, description, link, category, rating, price, students }) => {
    return (
        <div className="course-card">
            <div className="card-image">
                <img src={thumbnail} alt={title} loading="lazy" />
                <span className="category-tag">{category}</span>
            </div>
            <div className="card-content">
                <h3 className="card-title">{title}</h3>

                {rating && (
                    <div className="card-rating">
                        <span className="rating-score">{rating}</span>
                        <Star size={16} fill="#eab308" color="#eab308" />
                        <span className="students">({students.toLocaleString()} students)</span>
                    </div>
                )}

                <p className="card-description">{description}</p>

                <div className="card-footer">
                    {price && <span className="price">{price}</span>}
                    <a href={link} target="_blank" rel="noreferrer" className="btn btn-primary card-btn">
                        {price ? 'Enroll Now' : 'Watch Now'} <ExternalLink size={16} />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default CourseCard;
