import React from "react";
import { useNavigate } from "react-router-dom";

const CustomerDashboard = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div>
      <h2>Customer Dashboard</h2>
      <button onClick={() => navigate("/customer/products")}>View Products</button>
      <button onClick={() => navigate("/customer/wishlist")}>Wishlist</button>
      <button onClick={() => navigate("/customer/order")}>Orders</button>
      <br />
      <br />
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default CustomerDashboard;
