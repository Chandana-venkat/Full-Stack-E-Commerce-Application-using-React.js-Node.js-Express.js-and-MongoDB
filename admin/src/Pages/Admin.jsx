import React from "react";
import "./CSS/Admin.css";
import Sidebar from "../Components/Sidebar/Sidebar";
import AddProduct from "../Components/AddProduct/AddProduct";
import AdminLogin from "../Components/AdminLogin/AdminLogin";
import { Route, Routes, Navigate } from "react-router-dom";
import ListProduct from "../Components/ListProduct/ListProduct";

const Admin = () => {
  const token = localStorage.getItem("admin-token");

  return (
    <Routes>
      <Route
        path="/login"
        element={
          token ? <Navigate to="/addproduct" replace /> : <AdminLogin />
        }
      />

      <Route
        path="/*"
        element={
          token ? (
            <div className="admin">
              <Sidebar />
              <Routes>
                <Route path="/" element={<Navigate to="/addproduct" replace />} />
                <Route path="/addproduct" element={<AddProduct />} />
                <Route path="/listproduct" element={<ListProduct />} />
              </Routes>
            </div>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  );
};

export default Admin;

