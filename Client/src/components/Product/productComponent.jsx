import { Heart } from "lucide-react";
import "./productComponent.css";

export function ProductComponent({ image, title, price }) {
  return (
    <div className="fruit-container">
      <div className="fruit-image-container">
        <img className="fruit-image" src={image} alt={title} loading="lazy" />
        <div className="favorite-icon">
          <Heart />
        </div>
        <button className="add-button">+</button>
      </div>
      <div className="fruit-info">
        <h3 className="fruit-title">{title}</h3>
        <div className="fruit-price">{price}</div>
        <button className="shop-now-button">Shop Now</button>
      </div>
    </div>
  );
}
