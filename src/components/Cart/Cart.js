
import React, { useContext } from "react";
import ReactDOM from "react-dom";
import "./Cart.css";
import CartItem from "./CartItem";
import CartContext from "../../store/CartContext";

function Cart(props) {
  const cartCtx = useContext(CartContext);

  const cartItems = (
    <ul className="cart-items">
      {cartCtx.items.map((item) => (
        <CartItem
          key={item.id}
          name={item.name}
          description={item.description}
          price={item.price}
          amount={item.amount}
          onAdd={() => cartCtx.addItem(item)}
onRemove={() => cartCtx.removeItem(item.id)}
        />
      ))}
    </ul>
  );

  return ReactDOM.createPortal(
    <div className="cart-backdrop">
      <div className="cart-modal">
        <div className="cart-content">
          {cartItems}
        </div>

        <div className="cart-total">
          <span>Total Amount</span>
          <span>${cartCtx.totalAmount.toFixed(2)}</span>
        </div>

        <div className="cart-actions">
          <button
            className="cart-close"
            onClick={props.onClose}
          >
            Close
          </button>

          <button className="cart-order">
            Order
          </button>
        </div>
      </div>
    </div>,
    document.getElementById("overlays")
  );
}

export default Cart;
