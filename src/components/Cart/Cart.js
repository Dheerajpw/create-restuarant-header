
import React from "react";
import ReactDOM from "react-dom";
import "./Cart.css";
import CartItem from "./CartItem";

function Cart(props) {
  const cartItems = (
    <ul className="cart-items">
      <CartItem
        name="Sushi"
        description="Finest fish and veggies"
        price={22.99}
        amount={1}
      />

      <CartItem
        name="Schnitzel"
        description="A german specialty!"
        price={16.5}
        amount={1}
      />

      <CartItem
        name="Barbecue Burger"
        description="American, raw, meaty"
        price={12.99}
        amount={1}
      />

      <CartItem
        name="Green Bowl"
        description="Healthy and green."
        price={18.99}
        amount={1}
      />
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
          <span>$35.62</span>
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
