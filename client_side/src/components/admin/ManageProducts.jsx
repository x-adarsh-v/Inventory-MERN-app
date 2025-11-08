import React, { useState, useEffect } from "react";
import axios from "axios";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState({
    id: "",
    name: "",
    description: "",
    price: "",
    stock: "",
    categoryname: "",
    suppliername: ""
  });
  const [editingName, setEditingName] = useState(null);
  const token = localStorage.getItem("token");

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:3000/product/getall", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:3000/category/getall", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  const fetchSuppliers = async () => {
    try {
      const res = await axios.get("http://localhost:3000/supplier/getall", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSuppliers(res.data);
    } catch (err) {
      console.error("Error fetching suppliers:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    fetchSuppliers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddOrUpdate = async (e) => {
    e.preventDefault();
    try {
      if (editingName === null) {
        await axios.post("http://localhost:3000/product/add", form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.put(`http://localhost:3000/product/edit/${editingName}`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setEditingName(null);
      }
      setForm({
        id: "",
        name: "",
        description: "",
        price: "",
        stock: "",
        categoryname: "",
        suppliername: ""
      });
      fetchProducts();
    } catch (err) {
      console.error("Error saving product:", err);
    }
  };

  const handleEdit = (prod) => {
    setForm(prod);
    setEditingName(prod.name);
  };

  const handleDelete = async (name) => {
    try {
      await axios.delete(`http://localhost:3000/product/delete/${name}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchProducts();
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  return (
    <div>
      <h2>Manage Products</h2>
      <form onSubmit={handleAddOrUpdate}>
        <input type="number" name="id" placeholder="ID" value={form.id} onChange={handleChange} required />
        <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input type="text" name="description" placeholder="Description" value={form.description} onChange={handleChange} />
        <input type="number" name="price" placeholder="Price" value={form.price} onChange={handleChange} required />
        <input type="number" name="stock" placeholder="Stock" value={form.stock} onChange={handleChange} required />
        <select name="categoryname" value={form.categoryname} onChange={handleChange} required>
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.categoryname}>
              {cat.categoryname}
            </option>
          ))}
        </select>
        <select name="suppliername" value={form.suppliername} onChange={handleChange} required>
          <option value="">Select Supplier</option>
          {suppliers.map((sup) => (
            <option key={sup.id} value={sup.name}>
              {sup.name}
            </option>
          ))}
        </select>
        <button type="submit">{editingName === null ? "Add Product" : "Update Product"}</button>
      </form>

      <h3>Existing Products</h3>
      <ul>
        {products.map((prod) => (
          <li key={prod.id}>
            <strong>{prod.name}</strong> - ₹{prod.price} | Stock: {prod.stock}
            <br />
            Category: {prod.categoryname} | Supplier: {prod.suppliername}
            <br />
            <button onClick={() => handleEdit(prod)}>Edit</button>
            <button onClick={() => handleDelete(prod.name)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManageProducts;
