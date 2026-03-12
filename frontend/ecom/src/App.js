import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Products from "./pages/Products";
import Navbar from "./Components/Navbar";
import './App.css';
import Footer from "./pages/Footer";
import { useState } from "react";



function App() {

  const product = [{ name: "cloth1", price: "200" }, { name: "cloth1", price: "300" }, { name: "cloth1", price: "400" }, { name: "cloth2", price: "500" }, { name: "cloth3", price: "600" }, { name: "cloth4", price: "700" }];


  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Hoodie", price: 1200, qty: 1, image: "/img/1.jpg" },
    { id: 2, name: "Tshirt", price: 800, qty: 2, image: "/img/2.jpg" }
  ]);

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty < 1) return;

    setCartItems(
      cartItems.map(item =>
        item.id === id ? { ...item, qty } : item
      )
    );
  };

 

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/products"
          element={<Products product={product} />}
        />

        <Route path="/cart"  element={<Cart
        cartItems={cartItems}
        removeItem={removeItem}
        updateQty={updateQty}
      />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

      </Routes>
      <Footer />

    </BrowserRouter>
  );
}

export default App;