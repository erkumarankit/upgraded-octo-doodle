import { Link } from 'react-router-dom';

const CartSummary = ({ subtotal, tax, total, canCheckout }) => {
  return (
    <aside className="cart-summary">
      <h3>Order Summary</h3>
      <p>
        <span>Subtotal</span>
        <strong>${subtotal.toFixed(2)}</strong>
      </p>
      <p>
        <span>Tax (10%)</span>
        <strong>${tax.toFixed(2)}</strong>
      </p>
      <p className="cart-summary__total">
        <span>Total</span>
        <strong>${total.toFixed(2)}</strong>
      </p>
      <Link to="/checkout" className={`btn ${!canCheckout ? 'btn--disabled' : ''}`}>
        Proceed to checkout
      </Link>
    </aside>
  );
};

export default CartSummary;
