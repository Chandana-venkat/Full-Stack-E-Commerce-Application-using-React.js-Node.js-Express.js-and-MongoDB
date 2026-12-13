
// import React, { useEffect, useMemo, useState } from "react";
// import "./CSS/ShopCategory.css";
// import Item from "../Components/Item/Item";
// import { backend_url } from "../App";

// const ShopCategory = (props) => {
//   const [allproducts, setAllProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [sortBy, setSortBy] = useState("default");
//   const [visibleCount, setVisibleCount] = useState(8);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchInfo = async () => {
//       try {
//         const response = await fetch(`${backend_url}/allproducts`);

//         if (!response.ok) {
//           throw new Error("Failed to fetch products");
//         }

//         const data = await response.json();
//         setAllProducts(data);
//       } catch (error) {
//         console.error("Product fetch error:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchInfo();
//   }, []);

//   useEffect(() => {
//     setVisibleCount(8);
//     setSearch("");
//     setSortBy("default");
//   }, [props.category]);

//   const filteredProducts = useMemo(() => {
//     let products = allproducts.filter(
//       (item) => item.category === props.category
//     );

//     products = products.filter((item) =>
//       item.name.toLowerCase().includes(search.toLowerCase().trim())
//     );

//     switch (sortBy) {
//       case "name-asc":
//         products.sort((a, b) => a.name.localeCompare(b.name));
//         break;
//       case "name-desc":
//         products.sort((a, b) => b.name.localeCompare(a.name));
//         break;
//       case "price-low":
//         products.sort((a, b) => a.new_price - b.new_price);
//         break;
//       case "price-high":
//         products.sort((a, b) => b.new_price - a.new_price);
//         break;
//       case "newest":
//         products.sort(
//           (a, b) => new Date(b.date || 0) - new Date(a.date || 0)
//         );
//         break;
//       default:
//         break;
//     }

//     return products;
//   }, [allproducts, props.category, search, sortBy]);

//   const visibleProducts = filteredProducts.slice(0, visibleCount);

//   const handleLoadMore = () => {
//     setVisibleCount((previous) => previous + 8);
//   };

//   return (
//     <div className="shopcategory">
//       {props.banner && (
//         <div className="shopcategory-banner-container">
//           <img
//             src={props.banner}
//             className="shopcategory-banner"
//             alt="Category banner"
//           />
//         </div>
//       )}

//       <div className="shopcategory-indexSort">
//         <p>
//           Showing <strong>{visibleProducts.length}</strong> of{" "}
//           <strong>{filteredProducts.length}</strong> products
//         </p>

//         <div className="shopcategory-controls">
//           <input
//             type="text"
//             className="shopcategory-search"
//             placeholder="Search products..."
//             value={search}
//             onChange={(e) => {
//               setSearch(e.target.value);
//               setVisibleCount(8);
//             }}
//           />

//           <select
//             className="shopcategory-sort-select"
//             value={sortBy}
//             onChange={(e) => setSortBy(e.target.value)}
//           >
//             <option value="default">Sort By</option>
//             <option value="name-asc">Name (A-Z)</option>
//             <option value="name-desc">Name (Z-A)</option>
//             <option value="price-low">Price (Low to High)</option>
//             <option value="price-high">Price (High to Low)</option>
//             <option value="newest">Newest First</option>
//           </select>
//         </div>
//       </div>

//       {loading ? (
//         <p className="shopcategory-message">Loading products...</p>
//       ) : (
//         <>
//           <div className="shopcategory-products" id="products-section">
//             {visibleProducts.length > 0 ? (
//               visibleProducts.map((item) => (
//                 <Item
//                   key={item._id || item.id}
//                   id={item.id}
//                   name={item.name}
//                   image={item.image}
//                   new_price={item.new_price}
//                   old_price={item.old_price}
//                 />
//               ))
//             ) : (
//               <p className="shopcategory-message">
//                 No products found.
//               </p>
//             )}
//           </div>

//           {visibleCount < filteredProducts.length && (
//             <div className="shopcategory-loadmore">
//               <button onClick={handleLoadMore}>
//                 Explore More
//               </button>
//             </div>
//           )}
//         </>
//       )}
//     </div>
//   );
// };

// export default ShopCategory;

import React, { useEffect, useMemo, useState } from "react";
import "./CSS/ShopCategory.css";
import Item from "../Components/Item/Item";
import { backend_url } from "../App";

const ShopCategory = (props) => {
  const [allproducts, setAllProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [visibleCount, setVisibleCount] = useState(8);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInfo = async () => {
      try {
        const response = await fetch(`${backend_url}/allproducts`);

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        setAllProducts(data);
      } catch (error) {
        console.error("Product fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInfo();
  }, []);

  useEffect(() => {
    setVisibleCount(8);
    setSearch("");
    setSortBy("default");
  }, [props.category]);

  const filteredProducts = useMemo(() => {
    let products = allproducts.filter(
      (item) => item.category === props.category
    );

    products = products.filter((item) =>
      (item.name || "").toLowerCase().includes(search.toLowerCase().trim())
    );

    switch (sortBy) {
      case "name-asc":
        products.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
        break;

      case "name-desc":
        products.sort((a, b) => (b.name || "").localeCompare(a.name || ""));
        break;

      case "price-low":
        products.sort((a, b) => a.new_price - b.new_price);
        break;

      case "price-high":
        products.sort((a, b) => b.new_price - a.new_price);
        break;

      case "newest":
        products.sort(
          (a, b) => new Date(b.date || 0) - new Date(a.date || 0)
        );
        break;

      default:
        break;
    }

    return products;
  }, [allproducts, props.category, search, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((previous) => previous + 8);
  };

  return (
    <div className="shopcategory">
      {props.banner && (
        <div className="shopcategory-banner-container">
          <img
            src={props.banner}
            className="shopcategory-banner"
            alt="Category banner"
          />
        </div>
      )}

      <div className="shopcategory-indexSort">
        <p>
          Showing <strong>{visibleProducts.length}</strong> of{" "}
          <strong>{filteredProducts.length}</strong> products
        </p>

        <div className="shopcategory-controls">
          <input
            type="text"
            className="shopcategory-search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisibleCount(8);
            }}
          />

          <select
            className="shopcategory-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Sort By</option>
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
            <option value="price-low">Price (Low to High)</option>
            <option value="price-high">Price (High to Low)</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
      </div>

      {loading ? (
        <p className="shopcategory-message">Loading products...</p>
      ) : (
        <>
          <div className="shopcategory-products" id="products-section">
            {visibleProducts.length > 0 ? (
              visibleProducts.map((item) => (
                <Item
                  key={item._id || item.id}
                  id={item.id}
                  name={item.name}
                  image={item.image}
                  new_price={item.new_price}
                  old_price={item.old_price}
                />
              ))
            ) : (
              <p className="shopcategory-message">
                No products found.
              </p>
            )}
          </div>

          {visibleCount < filteredProducts.length && (
            <div className="shopcategory-loadmore">
              <button onClick={handleLoadMore}>
                Explore More
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ShopCategory;
