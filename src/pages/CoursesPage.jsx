import CourseFilters from '../components/course/CourseFilters';
import CourseGrid from '../components/course/CourseGrid';
import { useCourses } from '../hooks/useCourses';

const CoursesPage = () => {
  const {
    filteredCourses,
    query,
    setQuery,
    selectedCategory,
    setSelectedCategory,
    defaultCategory
  } = useCourses();

  return (
    <section className="container section">
      <div className="section__heading">
        <h1>All Courses</h1>
        <p>Explore and enroll in practical courses designed for career growth.</p>
      </div>

      <CourseFilters
        query={query}
        onQueryChange={setQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        defaultCategory={defaultCategory}
      />
      <CourseGrid courses={filteredCourses} />
    </section>
  );
};

export default CoursesPage;
