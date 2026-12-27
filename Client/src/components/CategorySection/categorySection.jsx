import { useContext } from "react";
import { CategoryComponent } from "./categoryComponent";
import "./categorySection.css";
import { CategoryContext } from "../../context/Context";

export function CategorySection() {
  const categoryData = useContext(CategoryContext);
  return (
    <div className="second-section">
      <div className="second-section-title-container">
        <h2 className="second-section-title">
          <span>Shop</span> by Category
        </h2>
      </div>
      <div className="category-container">
        {categoryData.map((el) => {
          return (
            <CategoryComponent
              id={el.id}
              categoryImage={el.image}
              title={el.name}
              description={el.description}
            />
          );
        })}
      </div>
    </div>
  );
}
