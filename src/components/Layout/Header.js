
import { useContext } from "react";
import CartContext from "../../store/CartContext";
import "./Header.css";

function Header(props) {
  const cartCtx = useContext(CartContext);

  return (
    <header className="header">
      <div className="logo">ReactMeals</div>

      <button
        className="cart-button"
        onClick={props.onShowCart}
      >
        <span>Your Cart</span>
        <span className="cart-badge">
          {cartCtx.totalQuantity}
        </span>
      </button>
    </header>
  );
}

export default Header;
