// import Navbar from "./Components/Navbar/Navbar";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Shop from "./Pages/Shop";
// import Cart from "./Pages/Cart";
// import Product from "./Pages/Product";
// import Footer from "./Components/Footer/Footer";
// import ShopCategory from "./Pages/ShopCategory";
// import InfoPage from "./Pages/InfoPage";

// import women_banner from "./Components/Assets/banner_women.png";
// import men_banner from "./Components/Assets/banner_mens.png";
// import kid_banner from "./Components/Assets/banner_kids.png";

// import LoginSignup from "./Pages/LoginSignup";
// import Checkout from "./Pages/Checkout";

// export const backend_url = "http://localhost:4000";
// export const currency = "₹";

// function App() {
//   return (
//     <div>
//       <Router>
//         <Navbar />

//         <Routes>
//           <Route path="/" element={<Shop />} />

//           <Route
//             path="/shop"
//             element={<ShopCategory category="shop" />}
//           />

//           <Route
//             path="/mens"
//             element={<ShopCategory banner={men_banner} category="men" />}
//           />

//           <Route
//             path="/womens"
//             element={<ShopCategory banner={women_banner} category="women" />}
//           />

//           <Route
//             path="/kids"
//             element={<ShopCategory banner={kid_banner} category="kid" />}
//           />

//           <Route path="/products" element={<ShopCategory category="shop" />} />

//           <Route path="/product/:productId" element={<Product />} />
//           <Route path="/cart" element={<Cart />} />
//           <Route path="/checkout" element={<Checkout />} />
//           <Route path="/login" element={<LoginSignup />} />

//           <Route path="/company" element={<InfoPage />} />
//           <Route path="/offices" element={<InfoPage />} />
//           <Route path="/about" element={<InfoPage />} />
//           <Route path="/contact" element={<InfoPage />} />
//         </Routes>

//         <Footer />
//       </Router>
//     </div>
//   );
// }

// export default App;


import Navbar from "./Components/Navbar/Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Shop from "./Pages/Shop";
import Cart from "./Pages/Cart";
import Product from "./Pages/Product";
import Footer from "./Components/Footer/Footer";
import ShopCategory from "./Pages/ShopCategory";
import InfoPage from "./Pages/InfoPage";

import women_banner from "./Components/Assets/banner_women.png";
import men_banner from "./Components/Assets/banner_mens.png";
import kid_banner from "./Components/Assets/banner_kids.png";

import LoginSignup from "./Pages/LoginSignup";
import Checkout from "./Pages/Checkout";

export const backend_url =
  "https://full-stack-e-commerce-application-using.onrender.com";

export const currency = "₹";

function App() {
  return (
    <div>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Shop />} />

          <Route
            path="/shop"
            element={<ShopCategory category="shop" />}
          />

          <Route
            path="/mens"
            element={<ShopCategory banner={men_banner} category="men" />}
          />

          <Route
            path="/womens"
            element={<ShopCategory banner={women_banner} category="women" />}
          />

          <Route
            path="/kids"
            element={<ShopCategory banner={kid_banner} category="kid" />}
          />

          <Route path="/products" element={<ShopCategory category="shop" />} />

          <Route path="/product/:productId" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<LoginSignup />} />

          <Route path="/company" element={<InfoPage />} />
          <Route path="/offices" element={<InfoPage />} />
          <Route path="/about" element={<InfoPage />} />
          <Route path="/contact" element={<InfoPage />} />
        </Routes>

        <Footer />
      </Router>
    </div>
  );
}

export default App;
