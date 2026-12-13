
import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import "./CartItems.css";
import cross_icon from "../Assets/cart_cross_icon.png";
import { ShopContext } from "../../Context/ShopContext";
import { backend_url, currency } from "../../App";

const CartItems = () => {
  const { products, cartItems, removeFromCart, getTotalCartAmount } =
    useContext(ShopContext);

  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [message, setMessage] = useState("");

  const subtotal = getTotalCartAmount();
  const total = Math.max(0, subtotal - discount);


  const applyPromoCode = () => {
    const code = promoCode.trim().toLowerCase();

    if (subtotal <= 0) {
      setMessage("Your cart is empty.");
      return;
    }

    if (code === "chandana_venkat") {
      setDiscount(subtotal * 0.10);
      setMessage("Congratulations! 10% discount applied.");
    } else {
      setDiscount(0);
      setMessage("Invalid promo code!");
    }
  };


  return (
    <div className="cartitems">
      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>

      <hr />

      {products.map((e) => {
        if (cartItems[e.id] > 0) {
          return (
            <div key={e.id}>
              <div className="cartitems-format-main cartitems-format">
                <img
                  className="cartitems-product-icon"
                  src={backend_url + e.image}
                  alt={e.name}
                />
                <p className="cartitems-product-title">{e.name}</p>
                <p>{currency}{e.new_price}</p>
                <button className="cartitems-quantity">
                  {cartItems[e.id]}
                </button>
                <p>{currency}{e.new_price * cartItems[e.id]}</p>
                <img
                  onClick={() => removeFromCart(e.id)}
                  className="cartitems-remove-icon"
                  src={cross_icon}
                  alt="Remove"
                />
              </div>
              <hr />
            </div>
          );
        }
        return null;
      })}

      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Cart Totals</h1>

          <div>
            <div className="cartitems-total-item">
              <p>Subtotal</p>
              <p>{currency}{subtotal}</p>
            </div>

            <hr />

            <div className="cartitems-total-item">
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>

            {discount > 0 && (
              <>
                <div className="cartitems-total-item">
                  <p>Discount</p>
                  <p>-{currency}{discount.toFixed(2)}</p>
                </div>
                <hr />
              </>
            )}

            <div className="cartitems-total-item">
              <h3>Total</h3>
              <h3>{currency}{total.toFixed(2)}</h3>
            </div>
          </div>

          <Link
            to="/checkout"
            state={{ discount, total, promoCode }}
            className="checkout-button"
          >
            PROCEED TO CHECKOUT
          </Link>
        </div>

        <div className="cartitems-promocode">
          <p>If you have a promo code, Enter it here</p>

          <div className="cartitems-promobox">
            <input
              type="text"
              placeholder="promo code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
            />

            <button onClick={applyPromoCode}>Submit</button>
          </div>

          {message && <p>{message}</p>}
        </div>
      </div>
    </div>
  );
};

export default CartItems;
