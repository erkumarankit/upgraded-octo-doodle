import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <section className="container section">
      <h1>404 - Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="btn">
        Go to homepage
      </Link>
    </section>
  );
};

export default NotFoundPage;
