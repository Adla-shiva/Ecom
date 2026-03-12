import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="footer">

      <div className="footer-section">
        <h3>EcomStore</h3>
        <p>Your trusted online shopping platform.</p>
      </div>

      <div className="footer-section">
        <h4>Quick Links</h4>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>
      </div>

      <div className="footer-section">
        <h4>Account</h4>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>

      <div className="footer-section">
        <h4>Contact</h4>
        <p>Email: support@ecomstore.com</p>
        <p>Phone: +91 9876543210</p>
      </div>

    </div>
  );
}

export default Footer;