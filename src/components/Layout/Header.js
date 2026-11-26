
import "./Header.css";

function Header(props) {
  return (
    <header className="header">
      <div className="logo">ReactMeals</div>

      <button
  className="cart-button"
  onClick={props.onShowCart}
>
  <span>Your Cart</span>
  <span className="cart-badge">3</span>
</button>
    </header>
  );
}

export default Header;
