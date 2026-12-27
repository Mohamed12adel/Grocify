import { useNavigate } from "react-router";
import "./categoryComponent.css";

const categories = {
  3: "/fruits",
  4: "/dairy",
  5: "/seafood",
};

export function CategoryComponent({ id, categoryImage, title, description }) {
  const navigate = useNavigate();

  function handleClick() {
    navigate(categories[id] ?? "/");
  }

  return (
    <div className="category">
      <div>
        <img src={categoryImage} alt="" className="image" loading="lazy" />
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
