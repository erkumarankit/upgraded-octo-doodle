const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {new Date().getFullYear()} CourseCraft. All rights reserved.</p>
        <p>Built with React + Vite skeleton for a course-selling eCommerce website.</p>
      </div>
    </footer>
  );
};

export default Footer;
