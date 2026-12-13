import { useState } from "react";
import { Products } from "../Product/products";
import "./productsSection.css";
import { useNavigate } from "react-router-dom";

export function ProductsScetion({ productsData }) {
  const [activeButton, setActiveButton] = useState(1);
  const categories = [
    { id: 1, name: "All" },
    { id: 2, name: "Fruits" },
    { id: 3, name: "Vegetables" },
    { id: 4, name: "Dairy" },
    { id: 5, name: "SeaFood" },
  ];

  const navigate = useNavigate();
  return (
    <div className="products-section">
      <h1 className="products-section-title">
        <span>Our</span> Products
      </h1>
      <div className="buttons-container">
        {categories.map((category) => (
          <button
            key={category.id}
            className={activeButton === category.id ? "active" : "inactive"}
            onClick={() => setActiveButton(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>
      <Products productsData={productsData[activeButton - 1]} />
      <button
        className="viewall-button"
        onClick={() => navigate("/allproducts")}
      >
        View All
      </button>
    </div>
  );
}
