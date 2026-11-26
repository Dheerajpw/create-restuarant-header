import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">Food Order</div>

      <nav className="navigation">
        <ul>
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/">Meals</a>
          </li>
          <li>
            <a href="/">About</a>
          </li>
        </ul>
      </nav>

      <button className="cart-button">Cart (0)</button>
    </header>
  );
}

export default Header;