import React, { useEffect, useState } from "react";
import axios from "axios";

const ProductView = () => {
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchProducts();
  }, []);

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

  const addToWishlist = (product) => {
    if (!wishlist.some((item) => item.name === product.name)) {
      setWishlist([...wishlist, product]);
      alert(`${product.name} added to wishlist!`);
    } else {
      alert("Already in wishlist");
    }
  };

  const placeOrder = (product) => {
    if (product.stock <= 0) {
      alert("Out of stock");
      return;
    }
    setOrders([...orders, product]);
    alert(`Order placed for ${product.name}`);
  };

  return (
    <div>
      <h2>Available Products</h2>
      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <ul>
          {products.map((prod) => (
            <li key={prod.id}>
              <strong>{prod.name}</strong> - ₹{prod.price} | Stock: {prod.stock}
              <br />
              <small>{prod.description}</small>
              <br />
              Category: {prod.categoryname} | Supplier: {prod.suppliername}
              <br />
              <button onClick={() => addToWishlist(prod)}>Add to Wishlist</button>
              <button onClick={() => placeOrder(prod)}>Buy Now</button>
              <hr />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProductView;
