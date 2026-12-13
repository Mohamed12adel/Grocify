import { CategoryComponent } from "./categoryComponent";
import "./secondSection.css";

export function SecondSection({ categoryData }) {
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
              title={el.title}
              description={el.description}
            />
          );
        })}
      </div>
    </div>
  );
}
