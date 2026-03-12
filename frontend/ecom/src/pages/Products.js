import Categories from "../Components/Categories";
import FilterSidebar from "../Components/FilterSidebar";
import SearchBar from "../Components/SearchBar";

function Products({ product }) {
  const prices = [
  "Under ₹500",
  "₹500 - ₹1000",
  "₹1000 - ₹2000",
  "Above ₹2000"
];

const sizes = [
  "XS",
  "S",
  "M",
  "L",
  "XL"
];
  return (
    <div>
    <SearchBar/>
    <Categories/>
    <FilterSidebar prices={prices} sizes={sizes}/>
    <div>
      {product.map((product) => (
        <div key={product.name} className="product-card">
          <img src={product.image} alt={product.name} />
          <h3>{product.name}</h3>
          <p className="price">
        ₹{product.price}
        <span className="discount">{product.discount}% OFF</span>
      </p>

      <p className="stock">{product.stock} products left</p>

          <button className="cart-btn">Add to Cart</button>
        </div>
      ))}
    </div>
    </div>
  );
}

export default Products;