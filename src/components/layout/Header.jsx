import { NavLink } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const Header = () => {
  const { cartCount } = useCart();

  return (
    <header className="header">
      <div className="container header__inner">
        <NavLink to="/" className="brand">
          CourseCraft
        </NavLink>

        <nav className="nav">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/courses">Courses</NavLink>
          <NavLink to="/checkout">Checkout</NavLink>
          <NavLink to="/cart" className="cart-pill">
            Cart ({cartCount})
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
