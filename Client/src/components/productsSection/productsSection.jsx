import { useState, useContext } from "react";
import { Products } from "../Product/products";
import "./productsSection.css";
import { useNavigate } from "react-router-dom";
import { ProductContext, CategoryContext } from "../../context/Context";

export function ProductsScetion() {
  const [activeButton, setActiveButton] = useState("all");

  const productsData = useContext(ProductContext);
  const categoriesData = useContext(CategoryContext);

  const navigate = useNavigate();

  const categories = [{ id: "all", name: "All" }, ...categoriesData];

  const filteredProducts =
    activeButton === "all"
      ? productsData
      : productsData.filter((product) => product.cat_id === activeButton);
  console.log("Selected category:", activeButton);
  console.log("Products:", filteredProducts);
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

      <Products productsData={filteredProducts} />

      <button
        className="viewall-button"
        onClick={() => navigate("/allproducts")}
      >
        View All
      </button>
    </div>
  );
}
