import React, { useState } from "react";
import "./AddProduct.css";
import upload_area from "../Assets/upload_area.svg";
import { backend_url } from "../../App";

const AddProduct = () => {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const [productDetails, setProductDetails] = useState({
    name: "",
    description: "",
    image: "",
    category: "women",
    new_price: "",
    old_price: ""
  });

  const changeHandler = (e) => {
    setProductDetails({
      ...productDetails,
      [e.target.name]: e.target.value
    });
  };

  const addProduct = async () => {
    const token = localStorage.getItem("admin-token");

    if (!token) {
      alert("Please login as admin first.");
      window.location.href = "/login";
      return;
    }

    if (
      !productDetails.name.trim() ||
      !productDetails.description.trim() ||
      !productDetails.old_price ||
      !productDetails.new_price ||
      !image
    ) {
      alert("Please fill all fields and select an image.");
      return;
    }

    setLoading(true);

    try {
      // Step 1: Upload image
      const formData = new FormData();
      formData.append("product", image);

      const uploadResponse = await fetch(`${backend_url}/upload`, {
        method: "POST",
        headers: {
          "auth-token": token
        },
        body: formData
      });

      const uploadData = await uploadResponse.json();

      if (!uploadResponse.ok || !uploadData.success) {
        throw new Error(uploadData.message || "Image upload failed");
      }

      // Step 2: Add product
      const product = {
        ...productDetails,
        image: uploadData.image_url,
        old_price: Number(productDetails.old_price),
        new_price: Number(productDetails.new_price)
      };

      const response = await fetch(`${backend_url}/addproduct`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "auth-token": token
        },
        body: JSON.stringify(product)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Product addition failed");
      }

      alert("Product Added Successfully!");

      setProductDetails({
        name: "",
        description: "",
        image: "",
        category: "women",
        new_price: "",
        old_price: ""
      });

      setImage(null);

    } catch (error) {
      console.error("Add product error:", error);
      alert(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="addproduct">
      <div className="addproduct-itemfield">
        <p>Product title</p>
        <input
          type="text"
          name="name"
          value={productDetails.name}
          onChange={changeHandler}
          placeholder="Type here"
        />
      </div>

      <div className="addproduct-itemfield">
        <p>Product description</p>
        <input
          type="text"
          name="description"
          value={productDetails.description}
          onChange={changeHandler}
          placeholder="Type here"
        />
      </div>

      <div className="addproduct-price">
        <div className="addproduct-itemfield">
          <p>Price</p>
          <input
            type="number"
            name="old_price"
            value={productDetails.old_price}
            onChange={changeHandler}
            placeholder="Type here"
          />
        </div>

        <div className="addproduct-itemfield">
          <p>Offer Price</p>
          <input
            type="number"
            name="new_price"
            value={productDetails.new_price}
            onChange={changeHandler}
            placeholder="Type here"
          />
        </div>
      </div>

      <div className="addproduct-itemfield">
        <p>Product category</p>
        <select
          value={productDetails.category}
          name="category"
          className="add-product-selector"
          onChange={changeHandler}
        >
          <option value="women">Women</option>
          <option value="men">Men</option>
          <option value="kid">Kid</option>
        </select>
      </div>

      <div className="addproduct-itemfield">
        <p>Product image</p>
        <label htmlFor="file-input">
          <img
            className="addproduct-thumbnail-img"
            src={image ? URL.createObjectURL(image) : upload_area}
            alt="Product preview"
          />
        </label>

        <input
          onChange={(e) => setImage(e.target.files[0] || null)}
          type="file"
          name="image"
          id="file-input"
          accept="image/*"
          hidden
        />
      </div>

      <button
        className="addproduct-btn"
        onClick={addProduct}
        disabled={loading}
      >
        {loading ? "ADDING..." : "ADD"}
      </button>
    </div>
  );
};

export default AddProduct;
