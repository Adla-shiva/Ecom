import { Link } from "react-router-dom";
import CartIcon from "./CartIcon";
import ProfileMenu from "./ProfileMenu";


function Navbar() {

  return (
    <div className="navbar">

      <h2 className="logo"><Link to='/'>EcomStore</Link></h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
      </div>

      <CartIcon />
      <ProfileMenu />

    </div>
  );
}

export default Navbar;