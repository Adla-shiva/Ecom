import React from "react";
import { Link } from "react-router-dom";
function ImageGallery() {

  const images = [
    "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS1xXSyXOlrDWhar_1qy9QxL-L6auXD3FNysiLnesX8QZpT0ACL3tCrMKJZBt9VFoeTEtTGx2RSI3QIHYMzzUWCWqnPfUtvzOG8iQf39-NRnq2uQy67j3xYYQ",
    "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS1xXSyXOlrDWhar_1qy9QxL-L6auXD3FNysiLnesX8QZpT0ACL3tCrMKJZBt9VFoeTEtTGx2RSI3QIHYMzzUWCWqnPfUtvzOG8iQf39-NRnq2uQy67j3xYYQ",
    "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS1xXSyXOlrDWhar_1qy9QxL-L6auXD3FNysiLnesX8QZpT0ACL3tCrMKJZBt9VFoeTEtTGx2RSI3QIHYMzzUWCWqnPfUtvzOG8iQf39-NRnq2uQy67j3xYYQ",
    "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS1xXSyXOlrDWhar_1qy9QxL-L6auXD3FNysiLnesX8QZpT0ACL3tCrMKJZBt9VFoeTEtTGx2RSI3QIHYMzzUWCWqnPfUtvzOG8iQf39-NRnq2uQy67j3xYYQ",
    "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS1xXSyXOlrDWhar_1qy9QxL-L6auXD3FNysiLnesX8QZpT0ACL3tCrMKJZBt9VFoeTEtTGx2RSI3QIHYMzzUWCWqnPfUtvzOG8iQf39-NRnq2uQy67j3xYYQ",
    "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS1xXSyXOlrDWhar_1qy9QxL-L6auXD3FNysiLnesX8QZpT0ACL3tCrMKJZBt9VFoeTEtTGx2RSI3QIHYMzzUWCWqnPfUtvzOG8iQf39-NRnq2uQy67j3xYYQ",
    "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS1xXSyXOlrDWhar_1qy9QxL-L6auXD3FNysiLnesX8QZpT0ACL3tCrMKJZBt9VFoeTEtTGx2RSI3QIHYMzzUWCWqnPfUtvzOG8iQf39-NRnq2uQy67j3xYYQ",
    "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS1xXSyXOlrDWhar_1qy9QxL-L6auXD3FNysiLnesX8QZpT0ACL3tCrMKJZBt9VFoeTEtTGx2RSI3QIHYMzzUWCWqnPfUtvzOG8iQf39-NRnq2uQy67j3xYYQ",
    "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS1xXSyXOlrDWhar_1qy9QxL-L6auXD3FNysiLnesX8QZpT0ACL3tCrMKJZBt9VFoeTEtTGx2RSI3QIHYMzzUWCWqnPfUtvzOG8iQf39-NRnq2uQy67j3xYYQ",
    "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS1xXSyXOlrDWhar_1qy9QxL-L6auXD3FNysiLnesX8QZpT0ACL3tCrMKJZBt9VFoeTEtTGx2RSI3QIHYMzzUWCWqnPfUtvzOG8iQf39-NRnq2uQy67j3xYYQ"        
  ];

  return (

    <div className="image-container">

      {images.map((img, index) => (
        <Link key={index} to={`/${img}`}>
          <img src={img} alt="product" />
        </Link>
      ))}

    </div>

  );

}

export default ImageGallery;