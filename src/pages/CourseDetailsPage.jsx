import { Link, useParams } from 'react-router-dom';
import { courses } from '../data/courses';
import { useCart } from '../context/CartContext';

const CourseDetailsPage = () => {
  const { courseId } = useParams();
  const { addToCart, items } = useCart();

  const course = courses.find((item) => item.id === courseId);

  if (!course) {
    return (
      <section className="container section">
        <h1>Course not found</h1>
        <Link to="/courses" className="btn">
          Back to courses
        </Link>
      </section>
    );
  }

  const alreadyAdded = items.some((item) => item.id === course.id);

  return (
    <section className="container section details">
      <img src={course.image} alt={course.title} className="details__image" />
      <div className="details__body">
        <p className="course-card__category">{course.category}</p>
        <h1>{course.title}</h1>
        <p>{course.description}</p>
        <ul>
          {course.outcomes.map((outcome) => (
            <li key={outcome}>{outcome}</li>
          ))}
        </ul>
        <p className="muted">
          Instructor: {course.instructor} • Level: {course.level} • Duration: {course.duration}
        </p>
        <strong className="details__price">${course.price}</strong>
        <button
          type="button"
          className="btn"
          onClick={() => addToCart(course)}
          disabled={alreadyAdded}
        >
          {alreadyAdded ? 'Already in cart' : 'Add to cart'}
        </button>
      </div>
    </section>
  );
};

export default CourseDetailsPage;
