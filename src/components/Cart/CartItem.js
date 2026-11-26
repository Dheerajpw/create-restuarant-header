
import "./CartItem.css";

function CartItem(props) {
  const price = `$${props.price.toFixed(2)}`;

  return (
    <li className="cart-item">
      <div>
        <h2>{props.name}</h2>
        <div className="cart-item-description">
          {props.description}
        </div>
        <div className="cart-item-price">{price}</div>
      </div>

      <div className="cart-item-amount">
        Amount: {props.amount}
      </div>
    </li>
  );
}

export default CartItem;
