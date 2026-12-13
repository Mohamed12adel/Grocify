import { useNavigate } from "react-router";
import "./categoryComponent.css";

const categories = {
  1: "/fruits",
  2: "/dairy",
  3: "/seafood",
};

export function CategoryComponent({ id, categoryImage, title, description }) {
  const navigate = useNavigate();

  function handleClick() {
    navigate(categories[id] ?? "/");
  }

  return (
    <div className="category">
      <div>
        <img src={categoryImage} alt="" className="image" />
      </div>
      <div className="category-info">
        <p className="category-title">{title}</p>
        <p className="category-description">{description}</p>
        <button className="see-all-button" onClick={handleClick}>
          See All
        </button>
      </div>
    </div>
  );
}
