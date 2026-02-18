import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { items, removeFromCart, subtotal, tax, total } = useCart();

  return (
    <section className="container section cart-layout">
      <div>
        <h1>Your Cart</h1>
        {items.length === 0 ? (
          <p className="empty-state">Your cart is empty. Add courses to continue.</p>
        ) : (
          <div className="cart-list">
            {items.map((item) => (
              <CartItem key={item.id} item={item} onRemove={removeFromCart} />
            ))}
          </div>
        )}
      </div>
      <CartSummary subtotal={subtotal} tax={tax} total={total} canCheckout={items.length > 0} />
    </section>
  );
};

export default CartPage;
