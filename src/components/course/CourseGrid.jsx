import CourseCard from './CourseCard';

const CourseGrid = ({ courses }) => {
  if (courses.length === 0) {
    return <p className="empty-state">No courses found. Try adjusting your filters.</p>;
  }

  return (
    <section className="course-grid">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </section>
  );
};

export default CourseGrid;
