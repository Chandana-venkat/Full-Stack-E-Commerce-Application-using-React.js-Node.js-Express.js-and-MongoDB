import React, { createContext, useEffect, useState } from "react";
import { backend_url } from "../App";

export const ShopContext = createContext(null);

const ShopContextProvider = (props) => {
  const [products, setProducts] = useState([]);

  const getDefaultCart = () => {
    const cart = {};
    for (let i = 0; i < 300; i++) {
      cart[i] = 0;
    }
    return cart;
  };

  const [cartItems, setCartItems] = useState(getDefaultCart());

  // Load products and logged-in user's cart
  useEffect(() => {
    const loadData = async () => {
      try {
        const productResponse = await fetch(`${backend_url}/allproducts`);

        if (!productResponse.ok) {
          throw new Error("Unable to load products");
        }

        const productData = await productResponse.json();
        setProducts(productData);

        const token = localStorage.getItem("auth-token");

        if (token) {
          const cartResponse = await fetch(`${backend_url}/getcart`, {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              "auth-token": token,
            },
            body: JSON.stringify({}),
          });

          const cartData = await cartResponse.json();

          if (!cartResponse.ok) {
            throw new Error(cartData.errors || cartData.error || "Unable to load cart");
          }

          if (cartData && typeof cartData === "object" && !Array.isArray(cartData)) {
            setCartItems({
              ...getDefaultCart(),
              ...cartData,
            });
          }
        }
      } catch (error) {
        console.error("ShopContext loading error:", error);
      }
    };

    loadData();
  }, []);

  // Calculate total amount
  const getTotalCartAmount = () => {
    let totalAmount = 0;

    for (const item in cartItems) {
      const quantity = Number(cartItems[item]);

      if (quantity > 0) {
        const itemInfo = products.find(
          (product) => product.id === Number(item)
        );

        if (itemInfo) {
          totalAmount += quantity * Number(itemInfo.new_price);
        }
      }
    }

    return totalAmount;
  };

  // Calculate total cart items
  const getTotalCartItems = () => {
    let totalItem = 0;

    for (const item in cartItems) {
      const quantity = Number(cartItems[item]);

      if (quantity > 0) {
        const itemInfo = products.find(
          (product) => product.id === Number(item)
        );

        if (itemInfo) {
          totalItem += quantity;
        }
      }
    }

    return totalItem;
  };

  // Add product to cart
  const addToCart = async (itemId) => {
    const token = localStorage.getItem("auth-token");

    if (!token) {
      alert("Please Login");
      return;
    }

    try {
      const response = await fetch(`${backend_url}/addtocart`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "auth-token": token,
        },
        body: JSON.stringify({
          itemId: Number(itemId),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Unable to add product");
      }

      setCartItems((prev) => ({
        ...prev,
        [itemId]: (Number(prev[itemId]) || 0) + 1,
      }));
    } catch (error) {
      console.error("Add to cart error:", error);
      alert(error.message);
    }
  };

  // Remove product from cart
  const removeFromCart = async (itemId) => {
    const token = localStorage.getItem("auth-token");

    if (!token) {
      alert("Please Login");
      return;
    }

    if (!cartItems[itemId] || cartItems[itemId] <= 0) {
      return;
    }

    try {
      const response = await fetch(`${backend_url}/removefromcart`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "auth-token": token,
        },
        body: JSON.stringify({
          itemId: Number(itemId),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Unable to remove product");
      }

      setCartItems((prev) => ({
        ...prev,
        [itemId]: Math.max(0, (Number(prev[itemId]) || 0) - 1),
      }));
    } catch (error) {
      console.error("Remove from cart error:", error);
      alert(error.message);
    }
  };

  const contextValue = {
    products,
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    getTotalCartItems,
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
