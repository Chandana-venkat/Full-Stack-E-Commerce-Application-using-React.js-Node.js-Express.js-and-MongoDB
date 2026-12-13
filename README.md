# 🛍️ Shopper – Full Stack E-Commerce Application
<img width="1442" height="850" alt="Screenshot 2026-12-12 161817" src="https://github.com/user-attachments/assets/468ca921-a7dc-403b-8ec6-e835216ee355" />


Shopper is a full-stack e-commerce web application developed using **React.js, Node.js, Express.js, and MongoDB**. It provides a smooth online shopping experience for customers and a separate admin panel for managing products.

## 🚀 Features

### 👤 Customer Application
- Browse products across Men, Women, and Kids categories.
- View product details and related products.
- Add products to the shopping cart.
- Update product quantities and remove items.
- User registration and login.
- Checkout with delivery details.
- Promo code functionality.
- Cash on Delivery and online payment options.

### 🔐 Admin Panel
- Admin login and authentication.
- JWT-based authentication.
- Add new products with images.
- Enter product names, descriptions, prices, and categories.
- Manage product information through backend APIs.
<img width="1208" height="878" alt="Screenshot 2026-12-13 175302" src="https://github.com/user-attachments/assets/473cdece-077b-4893-849a-4fad7c0455f8" />




### ⚙️ Backend
- REST API development using Node.js and Express.js.
- MongoDB database integration.
- User authentication and authorization.
- Product management APIs.
- Image upload functionality.
- Cart and checkout-related APIs.
<img width="1813" height="1017" alt="Screenshot 2026-12-13 171319" src="https://github.com/user-attachments/assets/a28e8e07-43ac-461a-87f0-3b060583707c" />



## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, HTML5, CSS3, JavaScript |
| Admin Panel | React.js |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Authentication | JSON Web Token (JWT) |
| API Testing | Postman |
| Payment Integration | Razorpay |
| Version Control | Git and GitHub |

## 📁 Project Structure

```text
Full_Stack_Ecommerce/
│
├── admin/          # Admin panel
│
├── backend/        # Node.js and Express backend
│
├── frontend/       # Customer shopping application
│
└── README.md


## 💻 Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Chandana-venkat/Full-Stack-E-Commerce-Application-using-React.js-Node.js-Express.js-and-MongoDB.git
```

### 2. Open the Project

```bash
cd Full-Stack-E-Commerce-Application-using-React.js-Node.js-Express.js-and-MongoDB
```

### 3. Backend Setup

```bash
cd backend
npm install
npm start
```

Backend runs at:

`http://localhost:4000`

### 4. Customer Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm start
```

Customer application runs at:

`http://localhost:3000`

### 5. Admin Panel Setup

Open another terminal:

```bash
cd admin
npm install
npm start
```

Admin panel runs at:

`http://localhost:3001`

## 🔑 Environment Variables

Create `.env` files in the required application folders and configure your own credentials.

Examples of required configuration:
- MongoDB connection URL
- JWT secret
- Razorpay API credentials

**Important:** Never upload actual API keys, database passwords, or secret credentials to GitHub. Environment files are excluded using `.gitignore`.

## 💳 Payment Integration

<img width="1916" height="1001" alt="Screenshot 2026-12-13 161720" src="https://github.com/user-attachments/assets/4859bc9f-eba5-4d7c-b307-a2389715c601" />


The application includes a checkout interface with Cash on Delivery and Razorpay payment options. Complete payment verification and order-processing workflows should be tested with Razorpay test credentials before production use.

## 🔮 Future Enhancements

- Complete payment verification and order management.
- Customer order history and order tracking.
- Improved admin dashboard and product management.
- Backend validation for promo codes and discounts.
- Deployment of frontend and backend.

## 👩‍💻 Developer

**Chandana Edupalli**

GitHub: [Chandana-venkat](https://github.com/Chandana-venkat)

## 📌 Project Repository

[Shopper – Full Stack E-Commerce Application](https://github.com/Chandana-venkat/Full-Stack-E-Commerce-Application-using-React.js-Node.js-Express.js-and-MongoDB)

---

⭐ If you find this project interesting, feel free to explore the repository!
