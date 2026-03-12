function Categories(){

  const categories = [
    "Mens",
    "Women",
    "Kids",
    "Tshirts",
    "Jeans",
    "Shoes",
    "Accessories",
  ];

  return(

    <div className="categories">

  <div className="dropdown">
    
    <button className="dropbtn">Categories</button>

    <div className="dropdown-content">
      {categories.map((c, index) => (
        <a href="#" key={index}>{c}</a>
      ))}
    </div>

  </div>

</div>

  )

}

export default Categories;