import React from "react";

function Cart({ cartItems, removeItem, updateQty }) {

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="cart-container">

      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div className="cart-items">

            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">

                <img src={item.image} alt={item.name} />

                <div className="cart-info">
                  <h4>{item.name}</h4>
                  <p>₹{item.price}</p>

                  <div className="qty-controls">
                    <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                  </div>

                </div>

                <div className="cart-right">
                  <p>₹{item.price * item.qty}</p>

                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>

              </div>
            ))}

          </div>

          <div className="cart-summary">

            <h3>Total: ₹{totalPrice}</h3>

            <button className="checkout-btn">
              Proceed to Checkout
            </button>

          </div>
        </>
      )}
    </div>
  );
}

export default Cart;