import { useMemo, useState } from 'react';
import { courses } from '../data/courses';

const DEFAULT_FILTER = 'All';

export const useCourses = () => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(DEFAULT_FILTER);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesCategory =
        selectedCategory === DEFAULT_FILTER || course.category === selectedCategory;
      const normalizedQuery = query.trim().toLowerCase();
      const matchesQuery =
        normalizedQuery.length === 0 ||
        course.title.toLowerCase().includes(normalizedQuery) ||
        course.instructor.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [query, selectedCategory]);

  return {
    courses,
    filteredCourses,
    query,
    setQuery,
    selectedCategory,
    setSelectedCategory,
    defaultCategory: DEFAULT_FILTER
  };
};
