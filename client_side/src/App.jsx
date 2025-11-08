// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import AdminDashboard from './components/admin/AdminDashboard';
import CustomerDashboard from './components/customer/CustomerDashboard';
import ManageCategories from './components/admin/ManageCategories';
import ManageSuppliers from './components/admin/ManageSuppliers';
import ManageProducts from './components/admin/ManageProducts';
import ProductView from './components/customer/ProductView';
// import Wishlist from './components/customer/Wishlist';
// import OrderPage from './components/customer/OrderPage';
import Home from "./components/Home"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/categories" element={<ManageCategories />} />
        <Route path="/admin/suppliers" element={<ManageSuppliers />} />
        <Route path="/admin/products" element={<ManageProducts />} />

        <Route path="/customer/dashboard" element={<CustomerDashboard />} />
        <Route path="/customer/products" element={<ProductView />} />
        {/* <Route path="/customer/wishlist" element={<Wishlist />} /> */}
        {/* <Route path="/customer/order" element={<OrderPage />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
