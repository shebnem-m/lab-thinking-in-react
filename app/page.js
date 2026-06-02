"use client";
import { useState } from "react";
import SearchBar from "../components/SearchBar";
import ProductTable from "../components/ProductTable";
import AddProductForm from "../components/AddProductForm";

const PRODUCTS = [
  { id: 1, name: "Apple", category: "Fruits", price: 1.0, inStock: true },
  { id: 2, name: "Dragonfruit", category: "Fruits", price: 3.5, inStock: true },
  { id: 3, name: "Passionfruit", category: "Fruits", price: 2.75, inStock: false },
  { id: 4, name: "Spinach", category: "Vegetables", price: 1.5, inStock: true },
  { id: 5, name: "Pumpkin", category: "Vegetables", price: 4.0, inStock: false },
  { id: 6, name: "Peas", category: "Vegetables", price: 0.99, inStock: true },
];

export default function Home() {
  const [filterText, setFilterText] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [products, setProducts] = useState(PRODUCTS); 
  const [sortByPrice, setSortByPrice] = useState("default");
  const handleAddProduct = (newProd) => {
    setProducts([...products, newProd]);
  };

 let sortedProducts = [...products];

  if (sortByPrice === "asc") {
    sortedProducts.sort((a, b) => {
      if (a.category !== b.category) {
        return a.category.localeCompare(b.category);
      }
      return a.price - b.price;
    });
  } else if (sortByPrice === "desc") {
    sortedProducts.sort((a, b) => {
      if (a.category !== b.category) {
        return a.category.localeCompare(b.category);
      }
      return b.price - a.price;
    });
  } else {
    sortedProducts.sort((a, b) => a.category.localeCompare(b.category));
  }
  
  return (
    <main>
      <h1>Product Table</h1>
      <p>Lab 7.08 -- Thinking in React</p>
      
      <SearchBar
        filterText={filterText}
        inStockOnly={inStockOnly}
        onFilterTextChange={setFilterText}
        onInStockOnlyChange={setInStockOnly}
      />
      <button 
        className="bonus-submit-btn" 
        onClick={() => {
          if (sortByPrice === "default") setSortByPrice("asc");
          else if (sortByPrice === "asc") setSortByPrice("desc");
          else setSortByPrice("default");
        }}
      >
        Sort by Price: {sortByPrice === "default" ? "Default" : sortByPrice === "asc" ? "🡩 Cheap First" : "🡫 Expensive First"}
      </button>
      <ProductTable
        products={sortedProducts} 
        filterText={filterText}
        inStockOnly={inStockOnly}
      />

      <AddProductForm onAddProduct={handleAddProduct} />
    </main>
  );
}