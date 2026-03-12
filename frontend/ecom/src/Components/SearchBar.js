import { useState } from "react";

function SearchBar(){

  const [search,setSearch] = useState("");

  const handleSearch=(e)=>{
    e.preventDefault();
    console.log("Search:",search);
  }

  return(

    <form onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
      />

      <button type="submit">Search</button>
    </form>

  )

}

export default SearchBar;