import React, { useContext, useState } from "react";
import "./ProductDisplay.css";

import star_icon from "../Assets/star_icon.png";
import star_dull_icon from "../Assets/star_dull_icon.png";

import { ShopContext } from "../../Context/ShopContext";
// import { backend_url, currency } from "../../App";
import { currency } from "../../App";

const ProductDisplay = ({ product }) => {
  const { addToCart } = useContext(ShopContext);

  const [selectedSize, setSelectedSize] = useState("");

  if (!product) {
    return <p>Product details not available.</p>;
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size first!");
      return;
    }

    addToCart(product.id);
  };

  return (
    <div className="productdisplay">

      {/* Product Image */}
      <div className="productdisplay-left">
        <div className="productdisplay-img">
          <img
            className="productdisplay-main-img"
            src={product.image}
            alt={product.name}
          />
        </div>
      </div>

      {/* Product Details */}
      <div className="productdisplay-right">

        <h1>{product.name}</h1>

        {/* Rating */}
        <div className="productdisplay-right-stars">
          <img src={star_icon} alt="star" />
          <img src={star_icon} alt="star" />
          <img src={star_icon} alt="star" />
          <img src={star_icon} alt="star" />
          <img src={star_dull_icon} alt="star" />
          <p>(122)</p>
        </div>

        {/* Price */}
        <div className="productdisplay-right-prices">
          <div className="productdisplay-right-price-old">
            {currency}{product.old_price}
          </div>

          <div className="productdisplay-right-price-new">
            {currency}{product.new_price}
          </div>
        </div>

        {/* Description */}
        <div className="productdisplay-right-description">
          {product.description}
        </div>

        {/* Size Selection */}
        <div className="productdisplay-right-size">
          <h1>Select Size</h1>

          <div className="productdisplay-right-sizes">
            {["S", "M", "L", "XL", "XXL"].map((size) => (
              <button
                key={size}
                type="button"
                className={
                  selectedSize === size ? "selected" : ""
                }
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Add To Cart */}
        <button onClick={handleAddToCart}>
          ADD TO CART
        </button>

        {/* Category */}
        <p className="productdisplay-right-category">
          <span>Category :</span> {product.category}
        </p>

        <p className="productdisplay-right-category">
          <span>Tags :</span> Modern, Latest
        </p>

      </div>
    </div>
  );
};

export default ProductDisplay;
