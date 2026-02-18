import Hero from '../components/common/Hero';
import CourseGrid from '../components/course/CourseGrid';
import { courses } from '../data/courses';

const HomePage = () => {
  const featuredCourses = courses.slice(0, 3);

  return (
    <>
      <Hero />
      <section className="container section">
        <div className="section__heading">
          <h2>Featured Courses</h2>
          <p>Start with our most popular and highly-rated programs.</p>
        </div>
        <CourseGrid courses={featuredCourses} />
      </section>
    </>
  );
};

export default HomePage;
