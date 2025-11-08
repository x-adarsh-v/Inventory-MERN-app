import React from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <button onClick={() => navigate("/admin/categories")}>Manage Categories</button>
      <button onClick={() => navigate("/admin/suppliers")}>Manage Suppliers</button>
      <button onClick={() => navigate("/admin/products")}>Manage Products</button>
      <br />
      <br />
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default AdminDashboard;
