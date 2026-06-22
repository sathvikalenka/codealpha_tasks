import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      <h1>E-Commerce Store</h1>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/product">Products</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/checkout">Checkout</Link>
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
      </nav>

      <div className="hero">
        <h2>Welcome To Our Online Store</h2>

        <p>
          Discover amazing products, add them to your cart,
          and shop securely from anywhere.
        </p>

        <Link to="/product" className="shop-btn">
          Shop Now
        </Link>
      </div>

    </div>
  );
}

export default Home;