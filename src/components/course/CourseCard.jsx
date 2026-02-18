import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const CourseCard = ({ course }) => {
  const { addToCart, items } = useCart();
  const alreadyAdded = items.some((item) => item.id === course.id);

  return (
    <article className="course-card">
      <img src={course.image} alt={course.title} className="course-card__image" />
      <div className="course-card__body">
        <p className="course-card__category">{course.category}</p>
        <h3>{course.title}</h3>
        <p className="muted">By {course.instructor}</p>
        <p className="muted">
          ⭐ {course.rating} • {course.students.toLocaleString()} students • {course.duration}
        </p>
        <div className="course-card__cta-row">
          <strong>${course.price}</strong>
          <div className="course-card__buttons">
            <Link to={`/courses/${course.id}`} className="btn btn--secondary">
              Details
            </Link>
            <button
              type="button"
              className="btn"
              onClick={() => addToCart(course)}
              disabled={alreadyAdded}
            >
              {alreadyAdded ? 'Added' : 'Add to cart'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default CourseCard;
