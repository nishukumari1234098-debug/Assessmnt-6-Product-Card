function Header({ cartCount }) {
  return (
    <header className="header">
      <h2>Shop Dashboard</h2>

      <div className="cart">
        Cart:
        <span>{cartCount}</span>
      </div>
    </header>
  );
}

export default Header;
