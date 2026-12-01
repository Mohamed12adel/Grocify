import "./categoryComponent.css";

export function CategoryComponent({ categoryImage, title, description }) {
  return (
    <div className="category">
      <div>
        <img src={categoryImage} alt="" className="image" />
      </div>
      <div className="category-info">
        <p className="category-title">{title}</p>
        <p className="category-description">{description}</p>
        <button className="see-all-button">See All</button>
      </div>
    </div>
  );
}
