"use client"; 
import { useState } from "react";

// Birbaşa funksiyanın başına "export default" yazırıq ki, Next.js səhv sala bilməsin
export default function AddProductForm({ onAddProduct }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Fruits");
  const [price, setPrice] = useState("");
  const [inStock, setInStock] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault(); 

    if (!name || !price) return;
    
    const newProduct = {
      id: Date.now(), 
      name: name,
      category: category,
      price: Number(price), 
      inStock: inStock
    };

    onAddProduct(newProduct);

    // Formu sıfırlayırıq
    setName("");
    setPrice("");
    setCategory("Fruits");
    setInStock(true);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "10px", maxWidth: "300px" }}>
      <h3>Add New Product</h3>
      <input 
        type="text" 
        placeholder="Product Name" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="Fruits">Fruits</option>
        <option value="Vegetables">Vegetables</option>
      </select>

      <input 
        type="number" 
        step="0.01" 
        placeholder="Price" 
        value={price} 
        onChange={(e) => setPrice(e.target.value)} 
      />

      <label style={{ display: "flex", gap: "5px", alignItems: "center" }}>
        <input 
          type="checkbox" 
          checked={inStock} 
          onChange={(e) => setInStock(e.target.checked)} 
        />
        In Stock
      </label>

      <button type="submit">Add Product</button>
    </form>
  );
}