import { Link } from "react-router-dom";

function CartIcon(){

  const cartCount = 2;

  return(

    <Link to="/cart">
      🛒 Cart ({cartCount})
    </Link>

  )

}

export default CartIcon;