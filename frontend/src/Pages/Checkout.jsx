import React, { useContext, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import { backend_url, currency } from "../App";

const Checkout = () => {
    const { products, cartItems, getTotalCartAmount } =
        useContext(ShopContext);

    const [paymentMethod, setPaymentMethod] = useState("COD");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState({});

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
    });

    const subtotal = getTotalCartAmount();

    const orderedProducts = products.filter(
        (product) => cartItems[product.id] > 0
    );

    const validateField = (name, value) => {
        switch (name) {
            case "name":
                return /^[a-zA-Z\s]{2,50}$/.test(value.trim())
                    ? ""
                    : "Enter a valid name";

            case "email":
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
                    ? ""
                    : "Enter a valid email";

            case "phone":
                return /^[6-9]\d{9}$/.test(value)
                    ? ""
                    : "Enter a valid 10-digit mobile number";

            case "address":
                return value.trim().length >= 10
                    ? ""
                    : "Enter a complete delivery address";

            default:
                return "";
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: validateField(name, value),
        }));

        setMessage("");
    };

    const validateForm = () => {
        const newErrors = {};

        Object.keys(formData).forEach((field) => {
            const error = validateField(field, formData[field]);
            if (error) newErrors[field] = error;
        });

        if (orderedProducts.length === 0 || subtotal <= 0) {
            newErrors.cart = "Your cart is empty";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const getAuthHeaders = () => ({
        "Content-Type": "application/json",
        "auth-token": localStorage.getItem("auth-token") || "",
    });

    // CASH ON DELIVERY
    const placeCODOrder = async () => {
        const response = await fetch(`${backend_url}/place-cod-order`, {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify({
                customer: formData,
            }),
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Unable to place COD order");
        }

        setMessage(
            `Order Confirmed! Your order ID is ${data.orderId}`
        );
    };

    // LOAD RAZORPAY CHECKOUT SCRIPT
    const loadRazorpay = () => {
        return new Promise((resolve) => {
            if (window.Razorpay) {
                resolve(true);
                return;
            }

            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";

            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);

            document.body.appendChild(script);
        });
    };

    // ONLINE PAYMENT
    const startOnlinePayment = async () => {
        const scriptLoaded = await loadRazorpay();

        if (!scriptLoaded) {
            throw new Error("Razorpay Checkout could not be loaded");
        }

        const response = await fetch(
            `${backend_url}/create-razorpay-order`,
            {
                method: "POST",
                headers: getAuthHeaders(),
                body: JSON.stringify({
                    customer: formData,
                }),
            }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Unable to create payment order");
        }

        const options = {
            key: data.keyId,
            amount: data.amount,
            currency: data.currency,
            name: "SHOPPER",
            description: "Shopper Order Payment",
            order_id: data.razorpayOrderId,

            prefill: {
                name: formData.name,
                email: formData.email,
                contact: formData.phone,
            },

            theme: {
                color: "#ff4141",
            },

            handler: async function (paymentResponse) {
                try {
                    const verifyResponse = await fetch(
                        `${backend_url}/verify-razorpay-payment`,
                        {
                            method: "POST",
                            headers: getAuthHeaders(),
                            body: JSON.stringify(paymentResponse),
                        }
                    );

                    const verifyData = await verifyResponse.json();

                    if (!verifyResponse.ok || !verifyData.success) {
                        throw new Error(
                            verifyData.message || "Payment verification failed"
                        );
                    }

                    setMessage(
                        `Payment Successful! Order Confirmed. Order ID: ${data.orderId}`
                    );
                } catch (error) {
                    setMessage(error.message);
                }
            },

            modal: {
                ondismiss: function () {
                    setMessage("Payment was cancelled. Your order is not confirmed.");
                },
            },
        };

        const paymentObject = new window.Razorpay(options);

        paymentObject.on("payment.failed", function (response) {
            setMessage(
                response.error.description || "Payment failed. Please try again."
            );
        });

        paymentObject.open();
    };

    const handlePlaceOrder = async () => {
        if (!validateForm()) return;

        if (!localStorage.getItem("auth-token")) {
            setMessage("Please login before placing your order.");
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            if (paymentMethod === "COD") {
                await placeCODOrder();
            } else {
                await startOnlinePayment();
            }
        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="checkout-page">
            <h1>Checkout</h1>

            <div className="checkout-container">

                <div className="checkout-details">
                    <h2>Delivery Details</h2>

                    <input
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                    {errors.name && <small>{errors.name}</small>}

                    <input
                        name="email"
                        type="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {errors.email && <small>{errors.email}</small>}

                    <input
                        name="phone"
                        type="tel"
                        placeholder="Mobile Number"
                        maxLength={10}
                        value={formData.phone}
                        onChange={(e) => {
                            const value = e.target.value
                                .replace(/\D/g, "")
                                .slice(0, 10);

                            handleChange({
                                target: {
                                    name: "phone",
                                    value,
                                },
                            });
                        }}
                    />
                    {errors.phone && <small>{errors.phone}</small>}

                    <textarea
                        name="address"
                        placeholder="Full Delivery Address"
                        value={formData.address}
                        onChange={handleChange}
                    />
                    {errors.address && <small>{errors.address}</small>}
                </div>

                <div className="checkout-order">
                    <h2>Order Summary</h2>

                    {orderedProducts.map((product) => (
                        <div className="checkout-product" key={product.id}>
                            <p>{product.name}</p>
                            <p>Qty: {cartItems[product.id]}</p>
                            <p>
                                {currency}
                                {product.new_price * cartItems[product.id]}
                            </p>
                        </div>
                    ))}

                    <hr />

                    <p>Subtotal: {currency}{subtotal}</p>
                    <p>Shipping Fee: Free</p>
                    <h3>Total: {currency}{subtotal}</h3>

                    {errors.cart && <small>{errors.cart}</small>}
                </div>

                <div className="checkout-payment">
                    <h2>Select Payment Method</h2>

                    {[
                        ["COD", "Cash on Delivery"],
                        ["PhonePe", "PhonePe"],
                        ["Google Pay", "Google Pay"],
                        ["UPI", "Other UPI Apps"],
                        ["Cards", "Credit / Debit Cards"],
                    ].map(([value, label]) => (
                        <label key={value}>
                            <input
                                type="radio"
                                name="payment"
                                value={value}
                                checked={paymentMethod === value}
                                onChange={(e) => {
                                    setPaymentMethod(e.target.value);
                                    setMessage("");
                                }}
                            />
                            {label}
                        </label>
                    ))}

                    <button
                        className="place-order-button"
                        onClick={handlePlaceOrder}
                        disabled={loading}
                    >
                        {loading ? "PLEASE WAIT..." : "PLACE ORDER"}
                    </button>

                    {message && (
                        <p className="checkout-success">
                            {message}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Checkout;
