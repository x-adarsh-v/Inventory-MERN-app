import React, { useState, useEffect } from "react";
import axios from "axios";

const ManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ id: "", categoryname: "", categorydescription: "" });
  const [editingId, setEditingId] = useState(null);
  const token = localStorage.getItem("token");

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
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddOrUpdate = async (e) => {
    e.preventDefault();
    try {
      if (editingId === null) {
        await axios.post("http://localhost:3000/category/addcatg", form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.put(`http://localhost:3000/category/edit/${editingId}`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setEditingId(null);
      }
      setForm({ id: "", categoryname: "", categorydescription: "" });
      fetchCategories();
    } catch (err) {
      console.error("Error saving category:", err);
    }
  };

  const handleEdit = (catg) => {
    setForm(catg);
    setEditingId(catg.id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/category/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchCategories();
    } catch (err) {
      console.error("Error deleting category:", err);
    }
  };

  return (
    <div>
      <h2>Manage Categories</h2>
      <form onSubmit={handleAddOrUpdate}>
        <input type="number" name="id" placeholder="ID" value={form.id} onChange={handleChange} required />
        <input type="text" name="categoryname" placeholder="Name" value={form.categoryname} onChange={handleChange} required />
        <input type="text" name="categorydescription" placeholder="Description" value={form.categorydescription} onChange={handleChange} required />
        <button type="submit">{editingId === null ? "Add Category" : "Update Category"}</button>
      </form>

      <h3>Existing Categories</h3>
      <ul>
        {categories.map((catg) => (
          <li key={catg.id}>
            <strong>{catg.categoryname}</strong> - {catg.categorydescription}
            <button onClick={() => handleEdit(catg)}>Edit</button>
            <button onClick={() => handleDelete(catg.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManageCategories;
