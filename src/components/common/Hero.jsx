import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div>
          <p className="hero__eyebrow">Upskill your future</p>
          <h1>Learn in-demand skills from top mentors</h1>
          <p>
            CourseCraft is a complete eCommerce skeleton for online course marketplaces with
            product discovery, cart management, and checkout flow.
          </p>
          <div className="hero__actions">
            <Link to="/courses" className="btn">
              Browse Courses
            </Link>
            <Link to="/checkout" className="btn btn--secondary">
              Quick Checkout
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
