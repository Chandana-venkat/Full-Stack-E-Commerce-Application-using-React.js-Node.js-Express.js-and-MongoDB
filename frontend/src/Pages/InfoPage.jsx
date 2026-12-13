
import React from "react";
import { useLocation, Link } from "react-router-dom";
import "./CSS/InfoPage.css";

const pageContent = {
    "/company": {
        title: "Welcome to Shopper",
        subtitle: "Your Style, Your Choice",
        description:
            "Shopper is an online shopping destination where you can explore fashion collections for men, women and kids. We aim to make shopping simple and convenient.",
    },
    "/offices": {
        title: "Our Offices",
        subtitle: "We are here to help",
        description:
            "Shopper Customer Support\nIndia\nFor any shopping-related questions, please visit our Contact page.",
    },
    "/about": {
        title: "About Shopper",
        subtitle: "Making Online Shopping Easy",
        description:
            "Shopper brings together fashion collections for every occasion. Discover products, explore categories and enjoy a simple shopping experience.",
    },
    "/contact": {
        title: "Contact Us",
        subtitle: "We would love to hear from you",
        description:
            "Have a question about your order or our products? Contact our support team for assistance.",
    },
};

const InfoPage = () => {
    const location = useLocation();
    const page = pageContent[location.pathname];

    if (!page) return <h2>Page Not Found</h2>;

    return (
        <div className="info-page">
            <div className="info-content">
                <h1>{page.title}</h1>
                <h3>{page.subtitle}</h3>
                <p>{page.description}</p>

                {location.pathname === "/contact" && (
                    <div className="contact-details">
                        <p><strong>Email:</strong> support@shopper.com</p>
                        <p><strong>Website:</strong> Shopper Online Store</p>
                    </div>
                )}

                <Link to="/" className="info-home-button">
                    Continue Shopping
                </Link>
            </div>
        </div>
    );
};

export default InfoPage;
