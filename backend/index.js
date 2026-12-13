const crypto = require("crypto");
const Razorpay = require("razorpay");
const express = require("express");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");

require("dotenv").config({
  path: path.join(__dirname, ".env")
});

const app = express();
const port = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || "secret_ecom";

app.use(express.json());
app.use(cors());

// ================= DATABASE =================

console.log("MongoDB URI loaded:", !!process.env.MONGODB_URI);

// ================= USER MODEL =================

const Users = mongoose.model("Users", {
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: "customer" },
  cartData: { type: Object, default: {} },
  date: { type: Date, default: Date.now }
});

// ================= PRODUCT MODEL =================

const Product = mongoose.model("Product", {
  id: { type: Number, required: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  category: { type: String, required: true },
  subcategory: { type: String, default: "clothing" },
  new_price: Number,
  old_price: Number,
  date: { type: Date, default: Date.now },
  avilable: { type: Boolean, default: true }
});

// ================= ORDER MODEL =================

const Order = mongoose.model("Order", {
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Users",
    required: true
  },

  customer: {
    name: String,
    email: String,
    phone: String,
    address: String
  },

  items: [{
    productId: Number,
    name: String,
    quantity: Number,
    price: Number
  }],

  amount: Number,

  paymentMethod: {
    type: String,
    enum: ["COD", "ONLINE"]
  },

  paymentStatus: {
    type: String,
    enum: ["pending", "paid"],
    default: "pending"
  },

  orderStatus: {
    type: String,
    enum: ["pending", "confirmed"],
    default: "pending"
  },

  razorpayOrderId: String,
  razorpayPaymentId: String,

  date: {
    type: Date,
    default: Date.now
  }
});

// ================= AUTHENTICATION =================

const fetchuser = (req, res, next) => {
  const token = req.header("auth-token");

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Please login first"
    });
  }

  try {
    const data = jwt.verify(token, JWT_SECRET);
    req.user = data.user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
};

// ================= ADMIN AUTHORIZATION =================

const fetchadmin = async (req, res, next) => {
  try {
    const user = await Users.findById(req.user.id);

    if (!user || user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access only"
      });
    }

    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ================= IMAGE STORAGE =================

const storage = multer.diskStorage({
  destination: "./upload/images",

  filename: (req, file, cb) => {
    cb(
      null,
      `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`
    );
  }
});

const upload = multer({ storage });

// ================= ROOT API =================

app.get("/", (req, res) => {
  res.send("Shopper Backend is running");
});

// ================= CUSTOMER SIGNUP =================

app.post("/signup", async (req, res) => {
  try {
    const check = await Users.findOne({
      email: req.body.email
    });

    if (check) {
      return res.status(400).json({
        success: false,
        errors: "Existing user found with this email"
      });
    }

    const cart = {};

    for (let i = 0; i < 300; i++) {
      cart[i] = 0;
    }

    const user = new Users({
      name: req.body.username,
      email: req.body.email,
      password: req.body.password,
      cartData: cart,
      role: "customer"
    });

    await user.save();

    const token = jwt.sign(
      { user: { id: user._id } },
      JWT_SECRET
    );

    res.json({
      success: true,
      token
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// ================= CUSTOMER LOGIN =================

app.post("/login", async (req, res) => {
  try {
    const user = await Users.findOne({
      email: req.body.email
    });

    if (!user || req.body.password !== user.password) {
      return res.status(400).json({
        success: false,
        errors: "Please try with correct email/password"
      });
    }

    const token = jwt.sign(
      { user: { id: user._id } },
      JWT_SECRET
    );

    res.json({
      success: true,
      token
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// ================= ADMIN LOGIN =================

app.post("/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Users.findOne({
      email,
      role: "admin"
    });

    if (!admin || password !== admin.password) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin email or password"
      });
    }

    const token = jwt.sign(
      { user: { id: admin._id } },
      JWT_SECRET
    );

    res.json({
      success: true,
      token,
      role: admin.role,
      message: "Admin login successful"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ================= ADMIN IMAGE UPLOAD =================

app.post(
  "/upload",
  fetchuser,
  fetchadmin,
  upload.single("product"),
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image uploaded"
      });
    }

    res.json({
      success: 1,
      image_url: `/images/${req.file.filename}`
    });
  }
);

app.use("/images", express.static("upload/images"));

// ================= GET ALL PRODUCTS =================

app.get("/allproducts", async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

// ================= NEW COLLECTIONS =================

app.get("/newcollections", async (req, res) => {
  try {
    const products = await Product.find({
      category: "shop"
    });

    res.json(products.slice(-8));

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

// ================= POPULAR IN WOMEN =================

app.get("/popularinwomen", async (req, res) => {
  try {
    const products = await Product.find({
      category: "women"
    });

    res.json(products.slice(0, 4));

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

// ================= RELATED PRODUCTS =================

app.post("/relatedproducts", async (req, res) => {
  try {
    const products = await Product.find({
      category: req.body.category
    });

    res.json(products.slice(0, 4));

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

// ================= ADD TO CART =================

app.post("/addtocart", fetchuser, async (req, res) => {
  try {
    const userData = await Users.findById(req.user.id);

    if (!userData) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const itemId = Number(req.body.itemId);

    if (!Number.isInteger(itemId) || itemId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
        receivedItemId: req.body.itemId
      });
    }

    const product = await Product.findOne({
      id: itemId
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
        itemId
      });
    }

    if (!userData.cartData) {
      userData.cartData = {};
    }

    userData.cartData[itemId] =
      (Number(userData.cartData[itemId]) || 0) + 1;

    userData.markModified("cartData");

    await userData.save();

    console.log("ADD TO CART USER:", userData.email);
    console.log("CART SAVED:", userData.cartData);

    res.json({
      success: true,
      message: "Product added to cart",
      cartData: userData.cartData
    });

  } catch (error) {
    console.error("ADD TO CART ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ================= GET CART =================

app.post("/getcart", fetchuser, async (req, res) => {
  try {
    const userData = await Users.findById(req.user.id);

    if (!userData) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    console.log("LOGGED IN USER:", userData.email);
    console.log("MONGODB CART DATA:", userData.cartData);

    res.json(userData.cartData || {});

  } catch (error) {
    console.error("GET CART ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ================= REMOVE FROM CART =================

app.post("/removefromcart", fetchuser, async (req, res) => {
  try {
    const userData = await Users.findById(req.user.id);

    if (!userData) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const itemId = Number(req.body.itemId);

    if (!Number.isInteger(itemId) || itemId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    if (!userData.cartData) {
      userData.cartData = {};
    }

    const currentQuantity =
      Number(userData.cartData[itemId]) || 0;

    if (currentQuantity > 0) {
      userData.cartData[itemId] = currentQuantity - 1;
    }

    userData.markModified("cartData");

    await userData.save();

    console.log("CART AFTER REMOVE:", userData.cartData);

    res.json({
      success: true,
      message: "Product removed from cart",
      cartData: userData.cartData
    });

  } catch (error) {
    console.error("REMOVE CART ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ================= ADD PRODUCT =================

app.post(
  "/addproduct",
  fetchuser,
  fetchadmin,
  async (req, res) => {
    try {
      const products = await Product.find({})
        .sort({ id: -1 })
        .limit(1);

      const id = products.length > 0
        ? products[0].id + 1
        : 1;

      const product = new Product({
        id,
        name: req.body.name,
        description: req.body.description,
        image: req.body.image,
        category: req.body.category,
        subcategory: req.body.subcategory || "clothing",
        new_price: req.body.new_price,
        old_price: req.body.old_price
      });

      await product.save();

      res.json({
        success: true,
        id: product.id,
        name: product.name,
        category: product.category,
        subcategory: product.subcategory
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
);

// ================= REMOVE PRODUCT =================

app.post(
  "/removeproduct",
  fetchuser,
  fetchadmin,
  async (req, res) => {
    try {
      const product = await Product.findOneAndDelete({
        id: Number(req.body.id)
      });

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found"
        });
      }

      res.json({
        success: true,
        message: "Product removed"
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
);

// ================= UPDATE CATEGORY =================

app.post(
  "/updatecategory",
  fetchuser,
  fetchadmin,
  async (req, res) => {
    try {
      const { id, category } = req.body;

      const product = await Product.findOneAndUpdate(
        { id: Number(id) },
        { $set: { category } },
        { new: true }
      );

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found"
        });
      }

      res.json({
        success: true,
        message: "Product category updated",
        id: product.id,
        name: product.name,
        category: product.category
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
);

// ================= CUSTOMER VALIDATION =================

function validateCustomer(customer) {
  if (!customer || typeof customer !== "object") {
    return false;
  }

  return (
    /^[a-zA-Z\s]{2,50}$/.test(customer.name?.trim() || "") &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email || "") &&
    /^[6-9]\d{9}$/.test(customer.phone || "") &&
    (customer.address?.trim().length || 0) >= 10
  );
}

// ================= GET USER CART ITEMS =================

async function getUserCartItems(userId) {
  const user = await Users.findById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  const cart = user.cartData || {};

  const cartEntries = Object.entries(cart).filter(
    ([, quantity]) =>
      Number.isInteger(Number(quantity)) &&
      Number(quantity) > 0
  );

  console.log("ORDER USER:", user.email);
  console.log("ORDER CART:", cart);

  if (cartEntries.length === 0) {
    throw new Error("Your cart is empty");
  }

  const productIds = cartEntries.map(([id]) => Number(id));

  const products = await Product.find({
    id: { $in: productIds }
  });

  const items = cartEntries.map(([id, quantity]) => {
    const product = products.find(
      (p) => p.id === Number(id)
    );

    if (
      !product ||
      !Number.isFinite(product.new_price) ||
      product.new_price < 0
    ) {
      throw new Error(`Invalid product in cart: ${id}`);
    }

    return {
      productId: product.id,
      name: product.name,
      quantity: Number(quantity),
      price: product.new_price
    };
  });

  const amount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error("Invalid order amount");
  }

  return { items, amount };
}

// ================= CREATE RAZORPAY ORDER =================

app.post("/create-razorpay-order", fetchuser, async (req, res) => {
  try {
    if (
      !process.env.RAZORPAY_KEY_ID ||
      !process.env.RAZORPAY_KEY_SECRET
    ) {
      return res.status(500).json({
        success: false,
        message: "Razorpay keys are not configured"
      });
    }

    if (!validateCustomer(req.body.customer)) {
      return res.status(400).json({
        success: false,
        message: "Invalid delivery details"
      });
    }

    const { items, amount } =
      await getUserCartItems(req.user.id);

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET
    });

    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt: `shopper_${Date.now()}`
    });

    const order = await Order.create({
      userId: req.user.id,
      customer: req.body.customer,
      items,
      amount,
      paymentMethod: "ONLINE",
      paymentStatus: "pending",
      orderStatus: "pending",
      razorpayOrderId: razorpayOrder.id
    });

    res.json({
      success: true,
      keyId: process.env.RAZORPAY_KEY_ID,
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      orderId: order._id
    });

  } catch (error) {
    console.error("CREATE RAZORPAY ORDER ERROR:", error);

    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// ================= VERIFY RAZORPAY PAYMENT =================

app.post("/verify-razorpay-payment", fetchuser, async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment details are missing"
      });
    }

    const order = await Order.findOne({
      userId: req.user.id,
      razorpayOrderId: razorpay_order_id,
      paymentMethod: "ONLINE"
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    if (order.paymentStatus === "paid") {
      return res.json({
        success: true,
        message: "Order already confirmed"
      });
    }

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const expectedBuffer = Buffer.from(expectedSignature);
    const receivedBuffer = Buffer.from(razorpay_signature);

    if (
      expectedBuffer.length !== receivedBuffer.length ||
      !crypto.timingSafeEqual(expectedBuffer, receivedBuffer)
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed"
      });
    }

    order.razorpayPaymentId = razorpay_payment_id;
    order.paymentStatus = "paid";
    order.orderStatus = "confirmed";

    await order.save();

    res.json({
      success: true,
      message: "Payment successful. Order confirmed!"
    });

  } catch (error) {
    console.error("PAYMENT VERIFICATION ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ================= CASH ON DELIVERY =================

app.post("/place-cod-order", fetchuser, async (req, res) => {
  try {
    if (!validateCustomer(req.body.customer)) {
      return res.status(400).json({
        success: false,
        message: "Invalid delivery details"
      });
    }

    const { items, amount } =
      await getUserCartItems(req.user.id);

    const order = await Order.create({
      userId: req.user.id,
      customer: req.body.customer,
      items,
      amount,
      paymentMethod: "COD",
      paymentStatus: "pending",
      orderStatus: "confirmed"
    });

    res.json({
      success: true,
      message: "Order confirmed successfully!",
      orderId: order._id
    });

  } catch (error) {
    console.error("COD ORDER ERROR:", error);

    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// ================= CREATE ADMIN ACCOUNT =================

async function createAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.log("Admin credentials missing in .env");
    return;
  }

  const admin = await Users.findOneAndUpdate(
    { email },
    {
      $set: {
        name: "Shopper Admin",
        email,
        password,
        role: "admin"
      },
      $setOnInsert: {
        cartData: {}
      }
    },
    {
      upsert: true,
      new: true,
      runValidators: true
    }
  );

  console.log("Admin account ready:", admin.email);
}

// ================= START SERVER =================

async function startServer() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI missing in .env");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB Connected Successfully");

    await createAdmin();

    app.listen(port, () => {
      console.log("Server Running on port " + port);
    });

  } catch (error) {
    console.error("Server startup error:", error.message);
  }
}

startServer();
