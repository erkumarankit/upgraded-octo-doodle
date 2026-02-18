const CartItem = ({ item, onRemove }) => {
  return (
    <article className="cart-item">
      <img src={item.image} alt={item.title} className="cart-item__image" />
      <div>
        <h3>{item.title}</h3>
        <p className="muted">By {item.instructor}</p>
        <p className="muted">${item.price}</p>
      </div>
      <button type="button" className="btn btn--danger" onClick={() => onRemove(item.id)}>
        Remove
      </button>
    </article>
  );
};

export default CartItem;
