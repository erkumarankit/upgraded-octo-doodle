import { useState } from 'react';
import { useCart } from '../context/CartContext';

const CheckoutPage = () => {
  const { items, total, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return (
      <section className="container section">
        <h1>Thank you for your purchase! 🎉</h1>
        <p>You now have lifetime access to your selected courses.</p>
      </section>
    );
  }

  return (
    <section className="container section checkout-layout">
      <div>
        <h1>Checkout</h1>
        <p className="muted">This is a skeleton checkout flow (replace with payment integration).</p>

        <form className="checkout-form" onSubmit={handleSubmit}>
          <label>
            Full Name
            <input required type="text" name="fullName" />
          </label>
          <label>
            Email
            <input required type="email" name="email" />
          </label>
          <label>
            Card Number
            <input required type="text" name="cardNumber" placeholder="1234 5678 9012 3456" />
          </label>
          <button className="btn" type="submit" disabled={items.length === 0}>
            Pay ${total.toFixed(2)}
          </button>
        </form>
      </div>
      <aside className="checkout-summary">
        <h3>Items ({items.length})</h3>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <span>{item.title}</span>
              <strong>${item.price}</strong>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
};

export default CheckoutPage;
