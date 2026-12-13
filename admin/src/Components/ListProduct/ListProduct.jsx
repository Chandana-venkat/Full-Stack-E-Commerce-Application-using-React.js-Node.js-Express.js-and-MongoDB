
import React, { useEffect, useState } from "react";
import "./ListProduct.css";

const ListProduct = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:4000/allproducts");
      const data = await response.json();

      if (Array.isArray(data)) {
        setProducts(data);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const removeProduct = async (id) => {
    if (!window.confirm("Do you want to delete this product?")) return;

    try {
      const response = await fetch("http://localhost:4000/removeproduct", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const result = await response.json();

      if (result.success) {
        alert("Product deleted successfully");
        fetchProducts();
      } else {
        alert(result.message || "Unable to delete product");
      }
    } catch (error) {
      console.error(error);
      alert("Backend connection error");
    }
  };

  return (
    <div className="listproduct">
      <h1>All Products List</h1>

      <div className="listproduct-format-main">
        <p>Image</p>
        <p>Title</p>
        <p>Old Price</p>
        <p>New Price</p>
        <p>Category</p>
        <p>Remove</p>
      </div>

      <div className="listproduct-allproducts">
        <hr />

        {products.map((product) => (
          <div
            className="listproduct-format-main listproduct-format"
            key={product._id || product.id}
          >
            <img
              className="listproduct-product-icon"
              src={product.image}
              alt={product.name}
            />

            <p>{product.name}</p>
            <p>₹{product.old_price}</p>
            <p>₹{product.new_price}</p>
            <p>{product.category}</p>

            <button
              className="listproduct-remove-icon"
              onClick={() => removeProduct(product._id || product.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListProduct;
