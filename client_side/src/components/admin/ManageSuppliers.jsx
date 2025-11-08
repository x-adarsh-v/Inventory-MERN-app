import React, { useState, useEffect } from "react";
import axios from "axios";

const ManageSuppliers = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    id: "",
    name: "",
    email: "",
    categoryname: "",
    number: "",
    address: "",
  });
  const [editingId, setEditingId] = useState(null);
  const token = localStorage.getItem("token");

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

  useEffect(() => {
    fetchSuppliers();
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddOrUpdate = async (e) => {
    e.preventDefault();
    try {
      if (editingId === null) {
        await axios.post("http://localhost:3000/supplier/add", form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.put(`http://localhost:3000/supplier/edit/${editingId}`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setEditingId(null);
      }
      setForm({
        id: "",
        name: "",
        email: "",
        categoryname: "",
        number: "",
        address: "",
      });
      fetchSuppliers();
    } catch (err) {
      console.error("Error saving supplier:", err);
    }
  };

  const handleEdit = (sup) => {
    setForm(sup);
    setEditingId(sup.id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/supplier/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchSuppliers();
    } catch (err) {
      console.error("Error deleting supplier:", err);
    }
  };

  return (
    <div>
      <h2>Manage Suppliers</h2>
      <form onSubmit={handleAddOrUpdate}>
        <input type="number" name="id" placeholder="ID" value={form.id} onChange={handleChange} required />
        <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <select name="categoryname" value={form.categoryname} onChange={handleChange} required>
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.categoryname}>
              {cat.categoryname}
            </option>
          ))}
        </select>
        <input type="number" name="number" placeholder="Contact Number" value={form.number} onChange={handleChange} required />
        <input type="text" name="address" placeholder="Address" value={form.address} onChange={handleChange} />
        <button type="submit">{editingId === null ? "Add Supplier" : "Update Supplier"}</button>
      </form>

      <h3>Existing Suppliers</h3>
      <ul>
        {suppliers.map((sup) => (
          <li key={sup.id}>
            <strong>{sup.name}</strong> ({sup.email}) - {sup.categoryname}
            <button onClick={() => handleEdit(sup)}>Edit</button>
            <button onClick={() => handleDelete(sup.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManageSuppliers;
