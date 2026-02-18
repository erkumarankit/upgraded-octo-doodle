import { categories } from '../../data/courses';

const CourseFilters = ({ query, onQueryChange, selectedCategory, onCategoryChange, defaultCategory }) => {
  return (
    <section className="filters">
      <input
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search by title or instructor"
        className="filters__search"
      />

      <div className="filters__chips">
        {[defaultCategory, ...categories].map((category) => (
          <button
            type="button"
            key={category}
            className={`chip ${selectedCategory === category ? 'chip--active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
};

export default CourseFilters;
