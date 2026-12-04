import { Link } from 'react-router';

function Navbar({ cart }) {
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0)

  return (
    <nav className="navbar">
      <Link to="/" className="navbar_link">
        Home
      </Link>
      <Link to="/shop" className="navbar_link">
        Shop
      </Link>
      <Link to="/cart" className="navbar_link">
        <p>Cart {totalItems > 0 ? `(${totalItems})` : ""}</p>
      </Link>
    </nav>
  );
}

export default Navbar;